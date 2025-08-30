import { useGamification } from "../hooks/useGamification";
import Badge from "./Badge";


export default function GamificationDashboard({ userId }: { userId: number }) {
const stats = useGamification(userId);


if (!stats) return <p>Loading...</p>;


return (
<div className="p-4 bg-white rounded-2xl shadow-md">
<h2 className="text-xl font-bold mb-2">Gamification Dashboard</h2>
<p>Points: {stats.points}</p>
<p>Streak: {stats.streak}</p>
<div className="mt-2">
{stats.logs.map((log: any) => (
<div key={log.id} className="text-sm text-gray-600">
{log.action} +{log.points}
</div>
))}
</div>
<div className="mt-2 flex flex-wrap">
{stats.points >= 50 && <Badge name="Helper" />}
{stats.points >= 100 && <Badge name="Contributor" />}
{stats.points >= 250 && <Badge name="Champion" />}
</div>
</div>
);
}