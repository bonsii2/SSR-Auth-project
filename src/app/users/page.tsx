import { FetchUser } from "../hooks/fetchUsers";

export default async function Page(){

    const users = await FetchUser();
   return(
<div className="p-6">
    <h1 className="text-2xl font-bold mb-4"> user List </h1>
    <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-100">
                <tr>
                    <th className="px-4 py-2 text-left">Id</th>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Role</th>
                </tr>

            </thead>
            <tbody>
                {users.map((user: any) =>(
               <tr key={user.id} className="border-t">
                 <td className="px-4 py-2">{user.id}</td>
                 <td className="px-4 py-2">{user.name}</td>
                 <td className="px-4 py-2">{user.email}</td>
                 <td className="px-4 py-2">{user.role}</td>
               </tr>
                ))}

            </tbody>

        </table>


    </div>


</div>



   ) 
}