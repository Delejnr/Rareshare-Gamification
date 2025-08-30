export default function Badge({ name }: { name: string }) {
return (
<span className="bg-blue-200 text-blue-900 px-3 py-1 rounded-xl text-sm mr-2">
{name}
</span>
);
}