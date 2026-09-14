export interface ProjectData {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demo?: string;
  video?: string;
  image: string;
}

export const projectsData: ProjectData[] = [
  {
    title: 'Tidal Tempest',
    subtitle: 'Combat Robot',
    description: 'A 1lb plastic Antweight combat robot with a 4WD vertical spinner archetype balanced for damage and control, built by team Vortex Robotics. Won 1st place at Wreckage at The Rex in 2026.',
    technologies: ['OnShape', 'Robust Design', 'Motors', 'Power Electronics', '3D Printing', 'Radio Control'],
    githubUrl: 'https://github.com/EmilPtr/Tidal-Tempest',
    video: 'https://drive.google.com/file/d/1OeF9fXCXvX5nwOAosB9dsVP-GYeSDM0M/preview',
    image: 'https://raw.githubusercontent.com/EmilPtr/Tidal-Tempest/743f93c3d5db19e5a855272414bc0afe85270dad/Media/Competition/Super_Aura_Photo.png'
  },
  {
    title: 'SpiderBot MKI',
    subtitle: 'Walking Robot',
    description: 'A 4-legged walking robot, uses a complicated state-machine based keyframe system to control the movement of the robot. Built as an entry into the world of walking robots! Its name is Crabley!',
    technologies: ['OnShape', 'Motors', 'Power Electronics', '3D Printing', 'BLE Protocol', 'Circuit Design', 'Robotics', 'Control Systems', 'Arduino Framework', 'C++', 'State Machine', 'Walking Robotics', 'Gait Control', 'Motion Interpolation', 'Easing Functions', 'Robust Architecture'],
    githubUrl: 'https://github.com/EmilPtr/SpiderBot-MKI',
    video: 'https://drive.google.com/file/d/1Sr7uhE_uGHzpxwUtORZNtASo_lV68MyY/preview',
    image: 'https://private-user-images.githubusercontent.com/108554683/650224059-b6cd5d6d-c519-4fdc-8a9c-53c9ed440d22.JPEG?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3ODkxMjk5MjMsIm5iZiI6MTc4OTEyOTYyMywicGF0aCI6Ii8xMDg1NTQ2ODMvNjUwMjI0MDU5LWI2Y2Q1ZDZkLWM1MTktNGZkYy04YTljLTUzYzllZDQ0MGQyMi5KUEVHP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDkxMSUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA5MTFUMTIyNzAzWiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NTQ1ODA5NDNiNzVkNjRkMzA1MjQzNjhlYjVhNTE1YjAxODcxOWVkMDI3YTI0OWEzOWU3Yzk4MDBkOWYzNGQ2MCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPWltYWdlJTJGanBlZyJ9.OJWsKNp3wvsc3IkYK4MIjswfLpBjT1nv0bYj5gw2dEE'
  },
  {
    title: 'LimeArm MKI',
    subtitle: 'Robotic Arm',
    description: 'A 4-bar-linkage robotic arm built to be as resource and cost efficient as possible. Has full 4DOF range of motion and is controlled by an ESP32 microcontroller. Built for Hack Club Stasis',
    technologies: ['ESP32', 'Robotics', '3D Printing', 'CAD', 'Control Systems', 'Onshape', 'Electronics', 'Arduino Framework', 'C++'],
    githubUrl: 'https://github.com/EmilPtr/LimeArm-MKI',
    video: 'https://drive.google.com/file/d/1GkwxV1Ix10FxGRyfBV68P5_X3fs_jpAJ/preview',
    image: 'https://raw.githubusercontent.com/EmilPtr/LimeArm-MKI/refs/heads/main/PICTURES/IMG_0133.jpg'
  },
  {
    title: 'LMS',
    subtitle: 'Custom Media Server',
    description: 'A custom-built media server that is optimized for incredibly low-end devices. Has an old 2000s aesthetic and is built with a lightweight backend and frontend to minimize resource usage. It is built for Linux power users and works like a system utility, with specialized security features. Is currently running on a corebooted Acer Chromebook 315.',
    technologies: ['Linux', 'Caddy', 'HTML', 'CSS', 'JavaScript', 'Bash Scripting', 'Python', 'CLI', 'Web Development', 'Media Streaming', 'Architecture', 'Secure', 'Fail2Ban', 'Lightweight', 'Networking', 'Low Resource Usage', 'Multiplatform', 'Open Source'],
    githubUrl: 'https://github.com/EmilPtr/LMS',
    image: 'https://private-user-images.githubusercontent.com/108554683/651518521-77849383-3e95-4077-b150-59d2abf8d5cf.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3ODk0MDY4OTgsIm5iZiI6MTc4OTQwNjU5OCwicGF0aCI6Ii8xMDg1NTQ2ODMvNjUxNTE4NTIxLTc3ODQ5MzgzLTNlOTUtNDA3Ny1iMTUwLTU5ZDJhYmY4ZDVjZi5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjYwOTE0JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI2MDkxNFQxNzIzMThaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT0xYTNkZmViNTFhYjdhYjQwNmY3NjM3ZTExMmU5NjExYjcwNzc2ZDY3NGI3YjlkMmZmN2Y5ZDJmNmJiNGY0NTM2JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCZyZXNwb25zZS1jb250ZW50LXR5cGU9aW1hZ2UlMkZwbmcifQ.nsrz4pz2Mayh_qjJ7RgzWiFbNu39ANToylpQdBd7BGo'
  },
];
