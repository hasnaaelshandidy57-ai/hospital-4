import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  fullName: z
    .string()
    .min(1, "Required Full name")
    .regex(/^[A-Za-z\s]+$/, "Full name must contain letters only"),

  nationalId: z
    .string()
    .min(1, "Required ID")
    .regex(/^\d{14}$/, "ID must be 14 digits"),

  gender: z.string().min(1, "Required Gender"),

  dateOfBirth: z.string().min(1, "Required Date of Birth"),

  address: z
    .string()
    .min(1, "Required Address")
    .regex(/^[A-Za-z0-9\s,.-]+$/, "Address can contain letters and numbers only"),

  bloodType: z.string().min(1, "Required Blood Type"),

  phone: z
    .string()
    .min(1, "Required Phone number")
    .regex(/^\d{11}$/, "Phone must be 11 digits"),

  chronic: z
    .string()
    .min(1, "Required Chronic Disease")
    .regex(/^[A-Za-z\s]+$/, "Chronic Disease must contain letters only"),

  allergies: z
    .string()
    .min(1, "Required Allergies")
    .regex(/^[A-Za-z\s]+$/, "Allergies must contain letters only"),

  medication: z
    .string()
    .min(1, "Required Current Medication")
    .regex(/^[A-Za-z\s]+$/, "Medication must contain letters only"),
});

export default function FormPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    alert("Form submitted successfully ✅");
    console.log(data);
  };

  return (
    <div className=" min-h-screen flex justify-center items-center bg-[#a9d3f2] font-[Poppins]">
      <div className= "   ">
        <h2 className="text-[#003366] text-xl text-left mb-4 mt-1 ml-8">
          Welcome to MediVerse Hospital
        </h2>
        <p className="text-white text-sm text-left font-medium leading-tight mb-1">
          Please fill in your information below to complete </p>
          
        <p className="text-white text-sm text-left font-medium leading-tight mb-2">
          your registration.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="flex items-center justify-between mb-3 gap-3">
            <label className=" flex items-center justify-center bg-[#5ea0dd] text-white px-2 py-1 border border-black/40 text-sm font-medium w-[140px]">
              Full name
            </label>
            <input
              type="text"
              {...register("fullName")}
              className="border border-black/40 text-sm w-full px-2 py-1 outline-none bg-white"
            />
          </div>
          {errors.fullName && (
            <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
              {errors.fullName.message}
            </span>
          )}

          {/* National ID */}
          <div className="flex items-center justify-between mb-3 gap-3">
            <label className="   flex items-center justify-center    bg-[#5ea0dd] text-white px-2 py-1 border border-black/40 text-sm font-medium w-[140px]">
              National id
            </label>
            <input
              type="text"
              {...register("nationalId")}
              className="border border-black/40 text-sm w-full px-2 py-1 outline-none bg-white"
            />
          </div>
          {errors.nationalId && (
            <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
              {errors.nationalId.message}
            </span>
          )}

{/* Gender + Date of Birth */}
<div className="flex justify-between mb-3 gap-1">
  {/* Gender */}
  <div className="flex items-center gap-1 w-1/2">
    <label className=" flex items-center justify-center bg-[#5ea0dd] text-white text-sm font-medium px-2 py-1 border border-black/40 w-[100px] text-center">
      Gender
    </label>
    <select
      {...register("gender")}
      className="border border-black/40 text-sm w-20 px-2 py-1 outline-none bg-white ml-2"
    >
      <option value="">Select</option>
      <option>Male</option>
      <option>Female</option>
    </select>
  </div>

  {/* Date of Birth */}
  <div className="flex items-center gap-2 w-1/2">
    <label className="bg-[#5ea0dd] text-white text-sm font-medium px-2 py-1 border border-black/40 w-[130px] text-center">
      Date of Birth
    </label>
    <input
      type="date"
      {...register("dateOfBirth")}
      className="border border-black/40 text-sm w-20 px-2 py-1 outline-none bg-white"
    />
  </div>
</div>
{(errors.gender || errors.dateOfBirth) && (
  <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
    {errors.gender?.message || errors.dateOfBirth?.message}
  </span>
)}

          {/* Address */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <label className="  flex items-center justify-center  bg-[#5ea0dd] text-white px-2 py-1 border border-black/40 text-sm font-medium w-[160px] ">
              Address
            </label>
            <input
              type="text"
              {...register("address")}
              className="border border-black/40 text-sm w-full px-2 py-1 outline-none bg-white"
            />
          </div>
          {errors.address && (
            <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
              {errors.address.message}
            </span>
          )}

          
{/* Blood Type + Phone */}
<div className="flex justify-between mb-3 gap-2">
  {/* Blood Type */}
  <div className="flex items-center gap-1 w-1/2">
    <label className="bg-[#5ea0dd] text-white text-sm font-medium px-2 py-1 border border-black/40 w-[100px] text-center">
      Blood Type
    </label>
    <select
      {...register("bloodType")}
      className="border border-black/40 text-sm w-20 px-2 py-1 outline-none bg-white ml-2 "
    >
      <option value="">Select</option>
      <option>A+</option>
      <option>A-</option>
      <option>B+</option>
      <option>B-</option>
      <option>AB+</option>
      <option>AB-</option>
      <option>O+</option>
      <option>O-</option>
    </select>
  </div>

  {/* Phone Number */}
  <div className="flex items-center gap-2 w-1/2">
    <label className="bg-[#5ea0dd] text-white text-sm font-medium px-2 py-1 border border-black/40 w-[120px] text-center">
      Phone Number
    </label>
    <input
      type="text"
      {...register("phone")}
      className="border border-black/40 text-sm w-20 px-2 py-1 outline-none bg-white"
    />
  </div>
</div>
{(errors.bloodType || errors.phone) && (
  <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
    {errors.bloodType?.message || errors.phone?.message}
  </span>
)}


          {/* Chronic Diseases */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <label className=" flex items-center justify-cernter  bg-[#5ea0dd] text-white px-5 py-0.3 border border-black/40 text-sm font-medium w-[130px] text-center">
              Chronic Diseases
            </label>
            <input
              type="text"
              {...register("chronic")}
              className="border border-black/40 text-sm w-full px-2 py-1 outline-none bg-white"
            />
          </div>
          {errors.chronic && (
            <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
              {errors.chronic.message}
            </span>
          )}

          {/* Allergies */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <label className="  flex items-center justify-center bg-[#5ea0dd] text-white px-2 py-1 border border-black/40 text-sm font-medium w-[140px]">
              Allergies
            </label>
            <input
              type="text"
              {...register("allergies")}
              className="border border-black/40 text-sm w-full px-2 py-1 outline-none bg-white"
            />
          </div>
          {errors.allergies && (
            <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
              {errors.allergies.message}
            </span>
          )}

          {/* Medication */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <label className=" flex items-center justify-center  bg-[#5ea0dd] text-white px-2 py-0.3 border border-black/40 text-sm font-medium w-[140px] text-center">
              Current Medication
            </label>
            <input
              type="text"
              {...register(" medication")}
              className="border border-black/40 text-sm w-full px-2 py-1 outline-none bg-white"
            />
          </div>
          {errors.medication && (
            <span className="bg-pink-200 text-red-700 text-xs rounded-md px-2 py-1 inline-block mb-2 shadow-sm">
              {errors.medication.message}
            </span>
          )}

          {/* Buttons */}
          <div className="flex justify-center gap-10 mt-4">
            <button
              type="submit"
              className="bg-[#1a4b82] text-white font-bold px-10 py-0,3 rounded-md shadow-md hover:opacity-90"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={() => reset()}
              className="bg-white text-[#1a4b82] font-bold px-8 py-2 rounded-md shadow-md hover:opacity-90"
            >
              Clear Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}