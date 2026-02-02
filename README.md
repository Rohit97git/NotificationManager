# 🔔 Real-Time Notification System – Angular & RxJS

A real-time notification system built with Angular and RxJS that simulates server notifications arriving at random intervals. Users can pause and resume the notification stream while notifications are processed in sequence and displayed live in the UI.

This project demonstrates reactive programming concepts and efficient handling of asynchronous event streams using RxJS operators.

## 🚀 Features

1. Real-time notifications displayed automatically

2. Random notification arrival simulation

3. Pause & Resume notification stream

4. Ordered notification processing

5. Error handling & stream recovery

6. Responsive dashboard-style UI

7. Automatic subscription cleanup

8. Smooth UI updates

## 🧠 Concepts Demonstrated

1. Reactive programming with RxJS

2. Observable stream management

3. Sequential event processing

4. Component lifecycle handling

5. Stream control using Subjects

6. Error recovery in streams

7. UI updates from async data

## ⚙️ RxJS Operators Used

1. switchMap – Switch between paused and active streams

2. concatMap – Preserve notification order

3. timer – Simulate server notification timing

4. expand – Generate continuous notification streams

5. map – Transform emissions into notification objects

6. catchError – Handle stream errors safely

7. takeUntil – Clean subscriptions on component destroy

8. BehaviorSubject – Manage pause/resume state

9. Subject – Notification event broadcasting

## 🖥️ UI Preview

1. The interface includes:

2. Live notification panel

3. Notification counter

4. Pause/Resume controls

5. Scrollable notification list

6. Status indicator

7. Smooth hover effects

8. Ideal for dashboards, admin panels, or messaging systems.

##📂 Project Structure

src/
│
├── app/
│ ├── components/
│ │ └── notification-component/
│ │
│ ├── services/
│ │ └── notification-services.ts
│ │
│ └── models/
│ └── notificationModel.ts

##▶️ Running the Project

Clone repository

git clone <repo-url>

Install dependencies

npm install

Run application

ng serve

Open in browser:

http://localhost:4200

## 💡 Future Improvements

1. Notification queue while paused

2. Notification persistence

3. WebSocket integration

4. Notification grouping

5. Sound alerts

6. Toast notifications

7. Backend integration

##🛠️ Tech Stack

Angular, RxJS, TypeScript, Tailwind CSS, HTML, CSS

##📌 Author

Developed as part of Angular & RxJS learning and real-time system implementation practice.

##📢 Tags

Angular, RxJS, Real-Time Systems, Reactive Programming, Frontend Development
