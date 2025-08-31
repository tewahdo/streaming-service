// components/CategoryCard.tsx
interface Props {
  name: string;
  onClick?: () => void;
}

export default function CategoryCard({ name, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors font-semibold"
    >
      {name}
    </button>
  );
}
