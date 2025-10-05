'use client'
import { FetchOrganization } from "../hooks/fetchOrganization";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../hooks/useSupabase";
type organization = {
    id: string;
    name: string;
    phone: string;
    location: string;
    logo: string;
};
export  default function organization(){

    const [organizations, setOrganizations]= useState<organization[]>([]);
useEffect(() =>{
    async function loadData() {
  const orgs = await FetchOrganization();
  setOrganizations(orgs);
         }
         loadData();
}, []);

 async function handleDelete(id: string) {
  const { error } = await supabase.from("organization").delete().eq("id", id);
}



return (
  <div className="p-4">
    <h2 className="text-xl font-bold mb-4">Organizations</h2>

    <ul className="space-y-4">
      {organizations.map((org) => (
        <li key={org.id} className="border p-4 rounded">
          <h3 className="text-lg font-semibold">{org.name}</h3>
          <p>📞 {org.phone}</p>
          <p>📍 {org.location}</p>
          {org.logo && (
            <img
              src={org.logo}
              alt={`${org.name} logo`}
              className="w-32 mt-2"
            />
          )}
         <Link href={`/organizations/edit/${org.id}`}>edit</Link>
         <button  onClick={() => {
          if(confirm('are you sure to delete this item')){
          handleDelete(org.id)}}}>
            delete</button>
        </li>
      ))}
    </ul>
  </div>
);

}