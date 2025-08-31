import SubscriptionCard from '../../components/SubscriptionCard';

export default function SubscriptionPage() {
  const plans = [
    {
      title: 'Basic',
      price: '$5',
      features: ['Access to all movies', 'Standard Definition', '1 device streaming'],
    },
    {
      title: 'Standard',
      price: '$10',
      features: ['HD Quality', '2 devices streaming', 'No ads'],
    },
    {
      title: 'Premium',
      price: '$15',
      features: ['Ultra HD', '4 devices streaming', 'No ads', 'Offline downloads'],
    },
  ];

  return (
    <div className="px-10 py-10 space-y-8">
      <h1 className="text-4xl font-bold text-center mb-6">Choose Your Plan</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <SubscriptionCard
            key={plan.title}
            title={plan.title}
            price={plan.price}
            features={plan.features}
          />
        ))}
      </div>
    </div>
  );
}
