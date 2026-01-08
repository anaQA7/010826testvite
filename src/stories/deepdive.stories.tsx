import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '@/components/DeepDive';
import { Button } from '@/components/ui/button';

const meta: Meta<typeof DeepDive> = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

export const Default: Story = {
  args: {},
};

export const WithImage: Story = {
  args: {
    title: 'Mountain Retreat Experience',
    description: 'Discover breathtaking views and serene landscapes in this exclusive mountain getaway.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  },
};

export const WithChildren: Story = {
  args: {
    title: 'Interactive Deep Dive',
    description: 'Explore more with interactive elements and rich content below.',
    children: (
      <div className="space-y-4">
        <p className="text-sm text-gray-700">
          This deep dive includes additional interactive elements and content
          to help you explore further.
        </p>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          <li>Feature highlights</li>
          <li>Interactive elements</li>
          <li>Rich media content</li>
        </ul>
        <div className="flex gap-2">
          <Button size="sm">Learn More</Button>
          <Button size="sm" variant="outline">View Details</Button>
        </div>
      </div>
    ),
  },
};

export const FullFeatured: Story = {
  args: {
    title: 'Coastal Villa Experience',
    description: 'Immerse yourself in luxury with oceanfront views, private beach access, and world-class amenities.',
    imageUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
    className: 'max-w-2xl',
    children: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-semibold text-gray-900">Location:</span>
            <p className="text-gray-600">Malibu, California</p>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Guests:</span>
            <p className="text-gray-600">Up to 8 people</p>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Bedrooms:</span>
            <p className="text-gray-600">4 bedrooms</p>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Price:</span>
            <p className="text-gray-600">$850/night</p>
          </div>
        </div>
        <div className="pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2">Amenities</h4>
          <div className="flex flex-wrap gap-2">
            {['WiFi', 'Pool', 'Kitchen', 'Parking', 'Ocean View', 'Pet Friendly'].map((amenity) => (
              <span
                key={amenity}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>
        <Button className="w-full">Book Now</Button>
      </div>
    ),
  },
};
