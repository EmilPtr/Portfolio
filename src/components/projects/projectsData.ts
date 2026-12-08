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
    title: 'Nuclear Baby',
    subtitle: 'Combat Robot',
    description: 'A full-combat robot designed and built by team Vortex Robotics for the Ontario Botbrawl Fall Season. Developed over 2 months, with mechanical design, weapon fabrication, and electronics integration.',
    technologies: ['Onshape', 'Mechanical Design', 'Weapon Fabrication', 'Electronics Integration', '3D Printing', 'Power Electronics'],
    githubUrl: 'https://github.com/EmilPtr/NuclearBaby',
    video: 'https://drive.google.com/file/d/1kfnegcWBVJfdHdX2GqYWLfczgAvjoa72/preview',
    image: 'https://github.com/user-attachments/assets/37b4d37d-de62-4f65-92b3-97ba7c20040e'
  },
  {
    title: 'LimeArm MKII',
    subtitle: '4-DOF Robotic Arm',
    description: 'An open-source 4-DOF pick-and-place robotic arm featuring a rotary turret, gear trains, and belt-driven mechanisms. Runs custom C++ firmware on an ATmega2560, implementing 50 Hz PID control, encoder feedback, backlash compensation, and a custom binary serial protocol.',
    technologies: ['C++', 'ATmega2560', 'Embedded Systems', 'PID Control', 'Onshape', '3D Printing', 'Serial Communication'],
    githubUrl: 'https://github.com/EmilPtr/LimeArm-MKII',
    video: 'https://drive.google.com/file/d/1mLz99_BF-UfyK6yFCDBrJ8JyTSNh-YJq/preview',
    image: 'https://github.com/user-attachments/assets/f15bec8f-29da-4e9d-af7a-503198658ad9'
  },
  {
    title: 'LimeArmDash',
    subtitle: 'Robotic Arm Control Dashboard',
    description: 'A Python-based control dashboard for LimeArm MKII featuring a live 3D visualization of target and actual arm poses. Implements URDF-based inverse kinematics, XYZ positioning, motion scripting, and real-time telemetry feedback.',
    technologies: ['Python', 'Inverse Kinematics', 'URDF', '3D Visualization', 'Robotics', 'Serial Communication'],
    githubUrl: 'https://github.com/EmilPtr/LimeArmDash',
    video: 'https://drive.google.com/file/d/1mLz99_BF-UfyK6yFCDBrJ8JyTSNh-YJq/preview',
    image: 'https://github.com/user-attachments/assets/ef0334b2-dd06-4bf4-9b83-8fcf1f65ecc3'
  },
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
    image: 'https://github.com/user-attachments/assets/b6cd5d6d-c519-4fdc-8a9c-53c9ed440d22'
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
    image: 'https://github.com/user-attachments/assets/77849383-3e95-4077-b150-59d2abf8d5cf'
  },
];
