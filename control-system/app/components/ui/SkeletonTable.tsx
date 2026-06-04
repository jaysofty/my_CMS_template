// components/ui/SkeletonTable.tsx
export default function SkeletonTable() {
  return (
    <div className="space-y-2 mt-4">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="h-12 rounded bg-base-300 animate-pulse transition-colors duration-300"
        />
      ))}
    </div>
  );
}

//use it 
// if (loading) return <SkeletonTable />;