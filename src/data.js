export const PUSH_C = "#e8614d";
export const PULL_C = "#4d8fe8";
export const LEGS_C = "#48c47a";
export const REST_C = "#b48ee8";

export const DAY_COLORS = { push: PUSH_C, pull: PULL_C, legs: LEGS_C, rest: REST_C };

export const WEEKS = [
  { theme: "Foundation", note: "Learn the movements. Form over load always. Use lighter weight than you think you need." },
  { theme: "Build",      note: "Add 5 lb to main lifts vs. Week 1. Begin tracking every set in this log." },
  { theme: "Drive",      note: "Push intensity. Rest 2-3 min on heavy sets, 60-90 sec on accessories." },
  { theme: "Peak Load",  note: "Heaviest week so far. If form breaks down, drop 5 lb and nail it clean." },
  { theme: "Overload",   note: "Add 5 lb again to all main lifts. Your body is adapting — trust the process." },
  { theme: "Max Effort", note: "Peak week. Go for it. These are your best numbers before the deload." },
  { theme: "Deload",     note: "Drop ALL weights ~40%. Same exercises, same reps — lighter load, more recovery." },
];

export const SCHED = ["push","pull","legs","push","pull","legs","rest"];
export const DAYS_SHORT = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const HOME = [
  { name:"Smith Machine Bench Press",  sets:4, reps:"5",     main:true,  note:"Main strength lift. Full stop at chest, full lockout at top." },
  { name:"Smith Machine Incline Press",sets:3, reps:"8-10",  main:false, note:"30-45° incline. Upper chest focus, slow descent." },
  { name:"Dumbbell Shoulder Press",    sets:3, reps:"8-10",  main:false, note:"Seated or standing. Control the descent." },
  { name:"Dumbbell Lateral Raise",     sets:3, reps:"12-15", main:false, note:"Light weight, strict form — no swinging." },
  { name:"Dumbbell Tricep Kickback",   sets:3, reps:"12",    main:false, note:"Elbow pinned, full extension." },
  { name:"Ab Roller",                  sets:3, reps:"8-10",  main:false, note:"Knees on floor if needed. Brace core hard." },
];
const HOTEL_PUSH = [
  { name:"Barbell Bench Press",        sets:4, reps:"5",     main:true,  note:"Main strength lift. Full stop at chest, drive hard." },
  { name:"Incline Dumbbell Press",     sets:3, reps:"8-10",  main:false, note:"30-45° incline. Upper chest focus." },
  { name:"Cable Chest Fly",            sets:3, reps:"12-15", main:false, note:"Set cables at mid height. Squeeze at center." },
  { name:"Seated DB Shoulder Press",   sets:3, reps:"8-10",  main:false, note:"Control the descent. Don't let elbows flare." },
  { name:"Cable Lateral Raise",        sets:3, reps:"12-15", main:false, note:"One arm at a time. Strict form, light weight." },
  { name:"Cable Tricep Pushdown",      sets:3, reps:"12",    main:false, note:"Rope or bar. Elbows pinned, full extension." },
];

const HOME_PULL = [
  { name:"Smith Machine Bent-Over Row",sets:4, reps:"5",     main:true,  note:"Main strength lift. Hinge at hips, bar to lower chest." },
  { name:"Smith Machine Upright Row",  sets:3, reps:"8-10",  main:false, note:"Wide grip, elbows flare out above bar." },
  { name:"Dumbbell Single-Arm Row",    sets:3, reps:"8-10",  main:false, note:"Per side. Full range of motion, no twisting." },
  { name:"EZ Bar Curl",                sets:3, reps:"8-10",  main:false, note:"Strict — no swinging. Squeeze at top." },
  { name:"Dumbbell Hammer Curl",       sets:3, reps:"12",    main:false, note:"Neutral grip, controlled tempo both ways." },
  { name:"Dumbbell Rear Delt Fly",     sets:3, reps:"15",    main:false, note:"Hinged torso, light weight, wide arc." },
];
const HOTEL_PULL = [
  { name:"Barbell Bent-Over Row",      sets:4, reps:"5",     main:true,  note:"Main strength lift. Hinge at hips, bar to lower chest." },
  { name:"Lat Pulldown",               sets:3, reps:"8-10",  main:false, note:"Wide grip. Pull to upper chest, squeeze lats." },
  { name:"Seated Cable Row",           sets:3, reps:"8-10",  main:false, note:"Neutral grip. Drive elbows back, chest tall." },
  { name:"Dumbbell Single-Arm Row",    sets:3, reps:"8-10",  main:false, note:"Per side. Full ROM, no twisting." },
  { name:"EZ Bar / Barbell Curl",      sets:3, reps:"8-10",  main:false, note:"Strict — no swinging. Squeeze at peak." },
  { name:"Cable Rear Delt Fly",        sets:3, reps:"15",    main:false, note:"Set cables high. Squeeze rear delts." },
];

const HOME_LEGS = [
  { name:"Smith Machine Squat",        sets:4, reps:"5",     main:true,  note:"Main strength lift. Break parallel if mobility allows." },
  { name:"Smith Machine Romanian DL",  sets:3, reps:"8-10",  main:false, note:"Hinge, soft knees — feel the hamstring stretch." },
  { name:"Smith Machine Calf Raise",   sets:4, reps:"15-20", main:false, note:"Full stretch at bottom, 1-sec pause at top." },
  { name:"Dumbbell Goblet Squat",      sets:3, reps:"12",    main:false, note:"Slow tempo — 3 sec down, 1 sec pause." },
  { name:"Dumbbell Reverse Lunge",     sets:3, reps:"10/leg",main:false, note:"Step back, front knee tracks over toe." },
  { name:"Treadmill Incline Walk",     sets:1, reps:"10 min",main:false, note:"High incline, moderate pace. Finisher." },
];
const HOTEL_LEGS = [
  { name:"Barbell Back Squat",         sets:4, reps:"5",     main:true,  note:"Main strength lift. Break parallel, knees track toes." },
  { name:"Romanian Deadlift",          sets:3, reps:"8-10",  main:false, note:"Barbell or DBs. Hinge deep, feel the stretch." },
  { name:"Leg Press Machine",          sets:3, reps:"10-12", main:false, note:"Feet shoulder-width. Deep range, don't lock out." },
  { name:"Leg Curl Machine",           sets:3, reps:"12",    main:false, note:"Full stretch, squeeze at peak." },
  { name:"Standing Calf Raise",        sets:4, reps:"15-20", main:false, note:"Full stretch at bottom, pause at top." },
  { name:"Treadmill Incline Walk",     sets:1, reps:"10 min",main:false, note:"High incline finisher — glutes and calves." },
];

const REST_EX = [
  { name:"Treadmill Walk",             sets:1, reps:"25-30 min",main:false,note:"Zone 2 pace. Easy enough to hold a conversation." },
  { name:"Ab Roller / Cable Crunch",   sets:3, reps:"15",    main:false, note:"Squeeze hard, controlled descent." },
  { name:"Plank",                      sets:3, reps:"45-60s", main:false, note:"Neutral spine. Squeeze glutes, abs, lats." },
  { name:"Dumbbell Farmer Carry",      sets:3, reps:"40 steps",main:false,note:"Heavy. Core tight, shoulders packed." },
];

export const PLANS = {
  home: {
    label: "Home Gym",
    subtitle: "Smith Machine + Dumbbells + EZ Bar",
    days: {
      push: { label:"Push", tag:"Chest · Shoulders · Triceps", color:PUSH_C, exercises: HOME },
      pull: { label:"Pull", tag:"Back · Biceps · Rear Delts",  color:PULL_C, exercises: HOME_PULL },
      legs: { label:"Legs", tag:"Quads · Hamstrings · Glutes · Calves", color:LEGS_C, exercises: HOME_LEGS },
      rest: { label:"Active Rest", tag:"Recovery · Core · Cardio", color:REST_C, exercises: REST_EX },
    }
  },
  hotel: {
    label: "Gaylord Rockies",
    subtitle: "Full commercial gym · Aurora, CO · 24/7",
    days: {
      push: { label:"Push", tag:"Chest · Shoulders · Triceps", color:PUSH_C, exercises: HOTEL_PUSH },
      pull: { label:"Pull", tag:"Back · Biceps · Rear Delts",  color:PULL_C, exercises: HOTEL_PULL },
      legs: { label:"Legs", tag:"Quads · Hamstrings · Glutes · Calves", color:LEGS_C, exercises: HOTEL_LEGS },
      rest: { label:"Active Rest", tag:"Recovery · Core · Cardio", color:REST_C, exercises: REST_EX },
    }
  }
};
