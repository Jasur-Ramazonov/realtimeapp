import { useEffect, useState } from "react";
import { getAllUsers } from "../services/api";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserId } from "../services/slice";

const Login = () => {
  const [isUser, setIsUser] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [ids, setIds] = useState<string[]>([]);
  const [id, setId] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    getAllUsers((res) => {
      const ids = res.map((user) => {
        return user.id;
      });
      setIds(ids);
    });
  }, []);

  return (
    <div className="w-full h-[100vh] flex items-center justify-center">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(setUserId(id));
          if (isUser) {
            navigate("/user");
          } else {
            navigate("/admin");
          }
        }}
        className="w-[300px] h-fit border p-4 rounded-md flex flex-col gap-2"
      >
        <p className="text-center text-black font-bold text-3xl">Login</p>
        <p className="text-center ">choose your role</p>
        <div className="flex items-center justify-center gap-10">
          <div className="flex items-center justify-center gap-2">
            <p>user</p>
            <input
              type="radio"
              onChange={() => {
                setIsUser(true);
                setIsAdmin(false);
              }}
              checked={isUser}
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <p>admin</p>
            <input
              type="radio"
              onChange={() => {
                setIsUser(false);
                setIsAdmin(true);
              }}
              checked={isAdmin}
            />
          </div>
        </div>
        <p className="text-center">chouse your id</p>
        <select
          onChange={(e) => {
            setId(e.target.value);
          }}
          className="p-2 border rounded-md"
        >
          {ids?.map((id, i) => {
            return (
              <option key={i} value={id}>
                {id}
              </option>
            );
          })}
        </select>
        <button className="w-full p-2 text-white bg-blue-600 rounded-md">
          submit
        </button>
      </form>
    </div>
  );
};

export default Login;
