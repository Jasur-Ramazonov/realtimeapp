import { useEffect, useState } from "react";
import { getAllUsers } from "../services/api";
import { User } from "../types/userTypes";
import { useForm } from "react-hook-form";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

const Admin = () => {
  const [users, setUsers] = useState<User[]>();
  const [isOpen, setIsOpen] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const { register, handleSubmit, reset } = useForm<{
    title: string;
    body: string;
    userId: string;
  }>();

  useEffect(() => {
    getAllUsers((res) => {
      setUsers(res);
    });
  }, []);

  return (
    <div className="w-full h-[100vh] flex flex-col gap-5 relative">
      <p className="text-center font-bold text-3xl text-black">Users Table</p>
      {/* Table */}
      <table>
        <thead className="bg-gray-300">
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Id</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user, i) => {
            return (
              <tr key={i} className="text-center border">
                <td className="border">{i + 1}</td>
                <td className="border">{user.firstname}</td>
                <td className="border">{user.id}</td>
                <td className="border">
                  <button
                    onClick={() => {
                      setCurrentId(user.id);
                      setIsOpen(true);
                    }}
                    className="px-2 py-1 rounded-md bg-blue-600 text-white"
                  >
                    add notify
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {/* Modal */}
      <div
        onClick={() => {
          setIsOpen(false);
          reset();
        }}
        className={`w-full h-full absolute top-0 left-0 bg-black/30 ${
          isOpen ? "flex" : "hidden"
        } justify-center items-center`}
      >
        <form
          onClick={(e) => {
            e.stopPropagation();
          }}
          onSubmit={handleSubmit((data) => {
            data.userId = currentId;
            console.log(data);
            axios
              .post(
                "https://api-auction.tenzorsoft.uz/notification/create",
                data
              )
              .then(() => {
                reset();
                setIsOpen(false);
                toast.success("muvaffaqiyatli qo'shildi");
              });
          })}
          className="w-[300px] h-fit rounded-md bg-white p-4 flex flex-col gap-3"
        >
          <p className="text-center font-bold text-2xl text-black">
            Add natification
          </p>
          <input
            {...register("title")}
            type="text"
            placeholder="title"
            className="p-2 rounded-md border outline-none focus:ring-2 ring-blue-500 w-full"
          />
          <input
            {...register("body")}
            type="text"
            placeholder="body"
            className="p-2 rounded-md border outline-none focus:ring-2 ring-blue-500 w-full"
          />
          <button className="w-full bg-blue-600 text-white rounded-md py-2">
            submit
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Admin;
