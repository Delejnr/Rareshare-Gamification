const API_URL = import.meta.env.VITE_GAMIFICATION_API;


export async function awardPoints(userId: number, action: string) {
const res = await fetch(`${API_URL}/award`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ userId, action })
});
return res.json();
}


export async function getStats(userId: number) {
const res = await fetch(`${API_URL}/stats/${userId}`);
return res.json();
}
```


### 🔹 frontend/src/hooks/useGamification.ts
```ts
import { useState, useEffect } from "react";
import { getStats } from "../lib/api";


export function useGamification(userId: number) {
const [stats, setStats] = useState<any>(null);


useEffect(() => {
getStats(userId).then(setStats);
}, [userId]);


return stats;
}