import { CheckCircle, Circle, Package, Truck, Home } from 'lucide-react';

interface OrderStatusTimelineProps {
  status: string;
  createdAt: number;
}

const statusSteps = [
  { key: 'placed', label: 'Order Placed', icon: Package },
  { key: 'processing', label: 'Processing', icon: Circle },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: Home },
];

export default function OrderStatusTimeline({ status, createdAt }: OrderStatusTimelineProps) {
  const currentIndex = statusSteps.findIndex((step) => step.key === status);

  const estimatedDelivery = new Date(createdAt / 1000000 + 7 * 24 * 60 * 60 * 1000);

  return (
    <div className="space-y-6">
      <div className="relative">
        {statusSteps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={step.key} className="flex items-center mb-8 last:mb-0">
              <div className="relative flex items-center justify-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isCompleted ? <CheckCircle className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                </div>
                {index < statusSteps.length - 1 && (
                  <div
                    className={`absolute top-12 left-6 w-0.5 h-8 ${
                      isCompleted ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
              <div className="ml-4">
                <p className={`font-semibold ${isCurrent ? 'text-primary' : ''}`}>{step.label}</p>
                {isCurrent && (
                  <p className="text-sm text-muted-foreground">Current status</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {status !== 'delivered' && status !== 'cancelled' && (
        <div className="bg-muted p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Estimated Delivery</p>
          <p className="font-semibold">{estimatedDelivery.toLocaleDateString()}</p>
        </div>
      )}
    </div>
  );
}
