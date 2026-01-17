import { useState } from "react";
import { Dumbbell, Timer, Footprints, PersonStanding, Waves, Zap, ArrowLeft } from "lucide-react";

type Activity = "weightlifting" | "athletics" | "endurance" | "calisthenics" | "swimming" | "crossfit";

const activities: Record<Activity, {
  name: string;
  icon: React.ReactNode;
  desc: string;
  fields: { key: string; label: string; unit: string; ph: string; max: number }[];
}> = {
  weightlifting: {
    name: "Weight Lifting", icon: <Dumbbell className="w-8 h-8" />, desc: "Track your powerlifting PRs",
    fields: [
      { key: "deadlift", label: "Deadlift 1RM", unit: "kg", ph: "180", max: 400 },
      { key: "squat", label: "Squat 1RM", unit: "kg", ph: "160", max: 350 },
      { key: "bench", label: "Bench 1RM", unit: "kg", ph: "120", max: 250 },
    ],
  },
  athletics: {
    name: "Athletics", icon: <Zap className="w-8 h-8" />, desc: "Sprint and field events",
    fields: [
      { key: "sprint100", label: "100m Sprint", unit: "sec", ph: "11.5", max: 9.5 },
      { key: "longJump", label: "Long Jump", unit: "m", ph: "5.2", max: 9 },
      { key: "highJump", label: "High Jump", unit: "m", ph: "1.8", max: 2.5 },
    ],
  },
  endurance: {
    name: "Endurance Running", icon: <Footprints className="w-8 h-8" />, desc: "Long distance records",
    fields: [
      { key: "fiveK", label: "5K Time", unit: "min", ph: "22", max: 13 },
      { key: "tenK", label: "10K Time", unit: "min", ph: "48", max: 26 },
      { key: "halfMarathon", label: "Half Marathon", unit: "min", ph: "105", max: 58 },
    ],
  },
  calisthenics: {
    name: "Calisthenics", icon: <PersonStanding className="w-8 h-8" />, desc: "Bodyweight mastery",
    fields: [
      { key: "pushups", label: "Max Push-ups", unit: "reps", ph: "50", max: 150 },
      { key: "pullups", label: "Max Pull-ups", unit: "reps", ph: "15", max: 50 },
      { key: "squats", label: "Max Squats", unit: "reps", ph: "100", max: 300 },
    ],
  },
  swimming: {
    name: "Swimming", icon: <Waves className="w-8 h-8" />, desc: "Pool performance times",
    fields: [
      { key: "fifty", label: "50m Freestyle", unit: "sec", ph: "28", max: 21 },
      { key: "hundred", label: "100m Freestyle", unit: "sec", ph: "60", max: 46 },
      { key: "twoHundred", label: "200m Freestyle", unit: "sec", ph: "130", max: 102 },
    ],
  },
  crossfit: {
    name: "CrossFit", icon: <Timer className="w-8 h-8" />, desc: "Benchmark workout times",
    fields: [
      { key: "fran", label: "Fran Time", unit: "min", ph: "4.5", max: 2 },
      { key: "grace", label: "Grace Time", unit: "min", ph: "3", max: 1 },
      { key: "maxPullups", label: "Max Kipping Pull-ups", unit: "reps", ph: "30", max: 100 },
    ],
  },
};

const animals = [
  { name: "Cheetah", emoji: "🐆", quote: "Unstoppable. You're in the elite tier." },
  { name: "Wolf", emoji: "🐺", quote: "Pack leader material. Keep dominating." },
  { name: "Bear", emoji: "🐻", quote: "Raw power. You're a force of nature." },
  { name: "Lion", emoji: "🦁", quote: "King of the jungle. Respect earned." },
  { name: "Horse", emoji: "🐎", quote: "Strong and steady. You're built different." },
  { name: "Bull", emoji: "🐂", quote: "Relentless spirit. Keep charging forward." },
];

const getResult = (activity: Activity, stats: Record<string, string>) => {
  const config = activities[activity];
  const isTimeBasedAll = ["endurance", "swimming", "crossfit", "athletics"].includes(activity);
  
  let totalScore = 0;
  config.fields.forEach((f, i) => {
    const val = parseFloat(stats[f.key]) || 0;
    const isTimeBased = isTimeBasedAll && (activity !== "athletics" || f.key === "sprint100") 
      && (activity !== "crossfit" || f.key !== "maxPullups");
    
    if (isTimeBased) {
      const baseline = f.max * 2;
      totalScore += Math.min(100, Math.max(0, ((baseline - val) / (baseline - f.max)) * 100));
    } else {
      totalScore += Math.min(100, (val / f.max) * 100);
    }
  });
  
  const score = Math.round(totalScore / config.fields.length);
  const animalIndex = Math.min(5, Math.max(0, 5 - Math.floor(score / 17)));
  return { score, animal: animals[animalIndex] };
};

export default function Index() {
  const [selected, setSelected] = useState<Activity | null>(null);
  const [stats, setStats] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ score: number; animal: typeof animals[0] } | null>(null);

  const config = selected ? activities[selected] : null;

  const handleSubmit = () => {
    if (selected && config?.fields.every((f) => stats[f.key])) {
      setResult(getResult(selected, stats));
    }
  };

  const reset = () => { setSelected(null); setStats({}); setResult(null); };

  if (!selected) {
    return (
      <div className="min-h-screen bg-background px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
              TOTEM<span className="gradient-text">FIT</span>
            </h1>
            <p className="text-muted-foreground text-lg">Select your discipline</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(Object.keys(activities) as Activity[]).map((id) => (
              <button key={id} onClick={() => setSelected(id)} className="activity-card text-left group">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{activities[id].icon}</div>
                <h3 className="text-xl font-bold mb-1">{activities[id].name}</h3>
                <p className="text-muted-foreground text-sm">{activities[id].desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="min-h-screen bg-background px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="text-8xl mb-6 animate-bounce">{result.animal.emoji}</div>
          <h1 className="text-4xl font-black mb-2">You're a {result.animal.name}!</h1>
          <p className="text-muted-foreground mb-8">{result.animal.quote}</p>
          
          <div className="stat-card card-glow mb-8">
            <p className="text-muted-foreground text-sm mb-2">Fitness Score</p>
            <p className="text-6xl font-black gradient-text">{result.score}</p>
            <p className="text-muted-foreground text-sm mt-1">out of 100</p>
          </div>

          <div className="grid gap-3 mb-8">
            {config?.fields.map((f) => (
              <div key={f.key} className="flex justify-between items-center bg-card border border-border rounded-xl px-5 py-4">
                <span className="text-muted-foreground">{f.label}</span>
                <span className="font-bold">{stats[f.key]} <span className="text-muted-foreground font-normal">{f.unit}</span></span>
              </div>
            ))}
          </div>
          <button onClick={reset} className="btn-secondary">Start Over</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-16">
      <div className="max-w-lg mx-auto">
        <button onClick={() => { setSelected(null); setStats({}); }} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 text-primary mb-4">{config?.icon}</div>
          <h1 className="text-3xl font-black mb-1">{config?.name}</h1>
          <p className="text-muted-foreground">Enter your personal records</p>
        </div>
        <div className="space-y-5">
          {config?.fields.map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-muted-foreground mb-2">{f.label} <span className="text-primary">({f.unit})</span></label>
              <input type="number" placeholder={f.ph} value={stats[f.key] || ""} onChange={(e) => setStats((p) => ({ ...p, [f.key]: e.target.value }))} className="input-field" />
            </div>
          ))}
        </div>
        <button onClick={handleSubmit} disabled={!config?.fields.every((f) => stats[f.key])} className="btn-primary w-full mt-8 disabled:opacity-50 disabled:cursor-not-allowed">
          Calculate My Totem
        </button>
      </div>
    </div>
  );
}