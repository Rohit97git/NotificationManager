import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { NotificationModel } from '../../models/notification-model/notificationModel';
import { NotificationServices } from '../../services/notification-services';

@Component({
  selector: 'app-notification-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification-component.html',
  styleUrl: './notification-component.css',
})
export class NotificationComponent implements OnInit, OnDestroy {
  notifications: NotificationModel[] = [];
  paused = false;

  private destroy$ = new Subject<void>();

  constructor(
    private notificationService: NotificationServices,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.notificationService
      .getNotifications()
      .pipe(takeUntil(this.destroy$))
      .subscribe((notification) => {
        this.notifications.unshift(notification);
        this.cdr.detectChanges();
      });
  }

  pause() {
    this.paused = true;
    this.notificationService.pause();
  }

  resume() {
    this.paused = false;
    this.notificationService.resume();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
