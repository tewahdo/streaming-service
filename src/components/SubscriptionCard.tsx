interface Props {
  title: string;
  price: string;
  features: string[];
}

export default function SubscriptionCard({ title, price, features }: Props) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 flex flex-col justify-between shadow-lg hover:scale-105 transition-transform">
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-xl text-red-600 font-semibold mb-4">{price}/month</p>
      <ul className="mb-6 space-y-1 text-gray-300">
        {features.map((feature, idx) => (
          <li key={idx}>• {feature}</li>
        ))}
      </ul>
      <button className="mt-auto px-6 py-3 bg-red-600 rounded-lg hover:bg-red-700">
        Subscribe
      </button>
    </div>
  );
}
