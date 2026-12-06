import { Subject } from "rxjs";
import { ChangeDetectorRef } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Activity } from "@elevate/shared/models/sync/activity.model";
import { ActivitySyncEvent } from "@elevate/shared/sync/events/activity-sync.event";
import { CompleteSyncEvent } from "@elevate/shared/sync/events/complete-sync.event";
import { ConnectorType } from "@elevate/shared/sync/connectors/connector-type.enum";
import { SyncEvent } from "@elevate/shared/sync/events/sync.event";
import { StartedSyncEvent } from "@elevate/shared/sync/events/started-sync.event";
import { DesktopSyncService } from "../shared/services/sync/impl/desktop-sync.service";
import { DesktopSyncBarComponent } from "./desktop-sync-bar.component";

describe("DesktopSyncBarComponent", () => {
  let component: DesktopSyncBarComponent;

  beforeEach(() => {
    const syncService = {
      syncEvents$: new Subject<SyncEvent>(),
      stop: () => Promise.resolve()
    } as DesktopSyncService;
    const dialog: MatDialog = null;
    const changeDetectorRef = {
      markForCheck: () => undefined,
      detectChanges: () => undefined,
      detach: () => undefined
    } as ChangeDetectorRef;

    component = new DesktopSyncBarComponent(syncService, dialog, changeDetectorRef);
  });

  it("reports when a local sync finds no new activities", () => {
    component.handleSyncEventDisplay(new StartedSyncEvent(ConnectorType.FILE));
    component.handleSyncEventDisplay(new ActivitySyncEvent(ConnectorType.FILE, null, new Activity(), false));
    component.handleSyncEventDisplay(new CompleteSyncEvent(ConnectorType.FILE));

    expect(component.syncStatusText).toEqual("No new activities found in local files");
  });

  it("keeps the normal completion message when a new local activity is imported", () => {
    component.handleSyncEventDisplay(new StartedSyncEvent(ConnectorType.FILE));
    component.handleSyncEventDisplay(new ActivitySyncEvent(ConnectorType.FILE, null, new Activity(), true));
    component.handleSyncEventDisplay(new CompleteSyncEvent(ConnectorType.FILE));

    expect(component.syncStatusText).toEqual('Sync completed on connector "file"');
  });
});
