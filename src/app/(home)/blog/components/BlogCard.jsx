"use client";
import penImg from "@/../public/assets/header-pen-hpara.png";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const BlogCard = ({ blog }) => {
  return (
    <div className="card bg-base-100 shadow-box p-5 rounded-xl border-2 border-[#EBEDF0] hover:shadow-xl transition">
      {/* Image */}
      <figure>
        <img
          className="rounded-xl w-full aspect-[50/22] object-cover"
          src={blog?.img}
          alt={blog?.title}
        />
      </figure>

      {/* Body */}
      <div className="card-body p-0">
        <Link href={"/blog/1"} className="card-title text-lg font-semibold text-gray-800">
          {blog?.title}
        </Link>
        <p className="text-neutral-500 text-sm mt-1 line-clamp-2">{blog?.description}</p>
        <p className="text-neutral-900 text-sm mt-3 flex gap-2">
          <Image src={penImg} alt="pen Img" />
          <span className="font-medium text-gray-700">By {blog?.author}</span>
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
