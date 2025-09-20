import React from "react";
import suvImage from './assets/suv.jpg';
import sedansImage from './assets/Sedans.jpg';
import electricVehiclesImage from './assets/Electric Vehicles.jpg';
import motorcyclesImage from './assets/Motorcycles.jpg';

const services = [
  { id: 1, title: 'SUVs', description: 'Explore our range of stylish and powerful SUVs.', Image: suvImage },
  { id: 2, title: 'Sedans', description: 'Find the most comfortable and elegant Sedans.', Image: sedansImage },
  { id: 3, title: 'Electric Vehicles', description: 'Go green with our latest Electric Vehicles.', Image: electricVehiclesImage },
  { id: 4, title: 'Motorcycles', description: 'Check out our collection of stylish and high-performance motorcycles.', Image: motorcyclesImage },
];

const ServicesPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-16">
      <div className="container mx-auto text-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white shadow-lg rounded-lg p-6">
              <img
                src={service.Image}  
                alt={service.title}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="text-2xl font-semibold text-gray-800 mt-4">{service.title}</h3>
              <p className="text-gray-600 mt-4">{service.description}</p>
              <button className="mt-6 py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
