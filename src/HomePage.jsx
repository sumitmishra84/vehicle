import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

// Re-linking your local images with the correct paths
import suv from './assets/suv.jpg';
import electricVehicles from './assets/Electric Vehicles.jpg';
import Motorcycles from './assets/Motorcycles.jpg';
import Sedans from './assets/Sedans.jpg';

// Example vehicle data using your local images
const Vehicles = [
  {
    id: 1,
    name: "SUV",
    price: "30,000",
    image: suv,
  },
  {
    id: 2,
    name: "Sedan",
    price: "20,000",
    image: Sedans,
  },
  {
    id: 3,
    name: "Electric Car",
    price: "40,000",
    image: electricVehicles,
  },
  {
    id: 4,
    name: "Motorcycle",
    price: "10,000",
    image: Motorcycles,
  },
];

const VehicleHomePage = () => {
  // Re-enabling the GSAP animations
  useEffect(() => {
    gsap.from(".vehicle-card", {
      y: 50,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
    });
    gsap.from(".hero-button", {
      y: 20,
      delay: 1,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <section className="bg-blue-600 text-white py-20 flex-1">
        <div className="max-w-screen-2xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-4">
            Explore Our Vehicle Collection
          </h1>
          <p className="text-2xl mb-8">
            Find the best vehicles that suit your needs and style!
          </p>
          <Link
            to="/vehicles"
            className="hero-button px-8 py-4 bg-yellow-500 text-blue-800 font-semibold rounded-lg hover:bg-yellow-600"
          >
            Browse Vehicles
          </Link>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-screen-2xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-12">
            Featured Categories
          </h2>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="vehicle-card bg-gray-200 p-8 rounded-lg shadow-lg flex-1 min-w-[250px]">
              <h3 className="text-2xl font-semibold text-gray-800">SUVs</h3>
              <p className="text-gray-600 mt-2">
                Explore our range of stylish and powerful SUVs.
              </p>
              <Link
                to="/vehicles/suv"
                className="mt-4 inline-block text-blue-800 font-semibold hover:underline"
              >
                Explore SUVs
              </Link>
            </div>

            <div className="vehicle-card bg-gray-200 p-8 rounded-lg shadow-lg flex-1 min-w-[250px]">
              <h3 className="text-2xl font-semibold text-gray-800">Sedans</h3>
              <p className="text-gray-600 mt-2">
                Find the most comfortable and elegant Sedans.
              </p>
              <Link
                to="/vehicles/sedan"
                className="mt-4 inline-block text-blue-800 font-semibold hover:underline"
              >
                Explore Sedans
              </Link>
            </div>

            <div className="vehicle-card bg-gray-200 p-8 rounded-lg shadow-lg flex-1 min-w-[250px]">
              <h3 className="text-2xl font-semibold text-gray-800">
                Electric Vehicles
              </h3>
              <p className="text-gray-600 mt-2">
                Go green with our latest Electric Vehicles.
              </p>
              <Link
                to="/vehicles/electric"
                className="mt-4 inline-block text-blue-800 font-semibold hover:underline"
              >
                Explore EVs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="max-w-screen-2xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-12">
            Our Vehicle Collection
          </h2>

          <div className="flex flex-col md:flex-row justify-center gap-8">
            {Vehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="vehicle-card bg-white shadow-lg rounded-lg p-6 w-full md:w-80"
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-2xl font-semibold text-gray-800">{vehicle.name}</h3>
                <p className="text-gray-600 mt-2">Price: ${vehicle.price}</p>
                <Link
                  to={`/vehicles/${vehicle.name.toLowerCase().replace(' ', '-')}`}
                  className="mt-4 inline-block text-blue-600 font-semibold hover:underline"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-auto">
        <div className="max-w-screen-2xl mx-auto px-6 text-center">
          <p>&copy; 2025 Your Vehicle Store. All Rights Reserved.</p>
          <div className="mt-4">
            <a href="#" className="mx-2 text-gray-400 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="mx-2 text-gray-400 hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VehicleHomePage;