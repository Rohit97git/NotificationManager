import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Subject,
  Observable,
  timer,
  EMPTY,
  throwError,
  switchMap,
  concatMap,
  catchError,
  map,
  expand,
  of,
  delayWhen,
} from 'rxjs';

import { NotificationModel } from '../models/notification-model/notificationModel';

@Injectable({
  providedIn: 'root',
})
export class NotificationServices {
  private pause$ = new BehaviorSubject<boolean>(false);
  private notificationStream$ = new Subject<NotificationModel>();

  private notificationId = 0;

  constructor() {
    this.startNotificationGenerator();
  }

  // Public Stream

  getNotifications(): Observable<NotificationModel> {
    return this.notificationStream$.asObservable();
  }

  pause() {
    this.pause$.next(true);
  }

  resume() {
    this.pause$.next(false);
  }

  // Core Logic
  private startNotificationGenerator() {
    this.pause$
      .pipe(
        switchMap((paused) => (paused ? EMPTY : this.notificationLoop())),
        concatMap((notification) => this.processNotification(notification)),
        catchError((err) => {
          console.error('Recovered from error:', err);

          return EMPTY;
        }),
      )
      .subscribe({
        next: (notification) => {
          this.notificationStream$.next(notification);
        },
      });
  }

  // Random Interval
  private notificationLoop(): Observable<NotificationModel> {
    return timer(0).pipe(
      expand(() => timer(this.randomDelay())),
      map(() => this.createNotification()),
    );
  }

  // Processing
  private processNotification(notification: NotificationModel): Observable<NotificationModel> {
    if (Math.random() < 0.01) {
      return throwError(() => new Error('Random Notification Error'));
    }

    return of(notification);
  }

  // Helpers
  private createNotification(): NotificationModel {
    return {
      id: ++this.notificationId,
      message: `Notification #${this.notificationId}`,
      timestamp: new Date(),
    };
  }

  private randomDelay(): number {
    return 1000 + Math.random() * 4000; //1-5 sec
  }
}
