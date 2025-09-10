# **App Name**: ShikshaPulse

## Core Features:

- User Authentication: Simple login options including email/password, Google Sign-in, and guest mode for quick access.
- Tamper-Proof Timer: Server-side timer using Firebase serverTimestamp() to prevent cheating. Display-only client timer with server-calculated durations.
- Smart Time Display: Dynamically format study time display (e.g., '45 minutes', '1 hr 15 min') based on session duration.
- 7-Day Streak System: Realistic short-term streak system with badges and motivational quotes to encourage consistent study habits during the testing period. A tool helps determine whether the user earns a new streak today.
- Post-Session Form: Quick 3-question form to capture subject, focus level (1-5 stars), and a brief learning note.  Automatically detect mood based on focus ratings to adjust the displayed encouragements.
- Testing Dashboard: Simple dashboard displaying key metrics like today's study time, current streak, weekly total, and average focus, visualized through progress bars, calendars, and charts.
- Gamified Achievements: Testing-friendly achievements and a mini-leaderboard to drive engagement. Shows only top 10 and the user's position, focusing on weekly study hours, streak leaders, and most focused users.

## Style Guidelines:

- Primary color: Green (#4CAF50) to represent active sessions, completed goals, and streaks. Green was suggested in the prompt for representing active sessions.
- Background color: Light gray (#F5F5F5), desaturated from the green primary.
- Accent color: Blue (#2196F3) to highlight timers and progress bars.
- Body and headline font: 'PT Sans' (sans-serif) for its modern yet warm feel suitable for both headings and body text.
- Use clear, easily recognizable icons to represent streaks, achievements, and subjects.
- Mobile-first design with large, easy-to-tap buttons and clear time displays, promoting good contrast.
- Subtle animations when starting/pausing sessions or unlocking achievements to give feedback and improve user experience.