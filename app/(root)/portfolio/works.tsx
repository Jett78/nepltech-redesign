import Image from "next/image";
import React from "react";

const Works = () => {
  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="grid grid-cols-3 gap-8 my-12">
        {workdata.map((item, index) => (
          <div key={index} className="relative">
            <figure className="relative group overflow-hidden">
              <Image
                src={item.img}
                width={1000}
                height={1000}
                alt="logo"
                className="w-full h-full object-cover rounded-md"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent rounded-md hidden group-hover:block ease-in-out duration-300" />
              <div className="absolute bottom-4 left-4 translate-y-20 group-hover:translate-y-0 ease-in-out duration-300">
                <h2 className="text-xl font-medium text-white"> {item.name}</h2>{" "}
              </div>
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Works;

const workdata = [
  {
    img: "https://images.unsplash.com/photo-1695634621121-691d54259d37?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "La Cosmetics",
  },
  {
    img: "https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "La Cosmetics",
  },
  {
    img: "https://images.unsplash.com/photo-1676285436418-e6bc92a45fdb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "La Cosmetics",
  },
  {
    img: "https://images.unsplash.com/photo-1622465911894-1e73cbdc293a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "La Cosmetics",
  },
  {
    img: "https://images.unsplash.com/photo-1559650956-f5ce6186cc4d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1181",
    name: "La Cosmetics",
  },
  {
    img: "https://images.unsplash.com/photo-1548611716-4e35f54e6217?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "La Cosmetics",
  },
];
