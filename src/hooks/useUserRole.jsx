import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "./useAuth";

const useUserRole = () => {
  const { user, loading: authLoading } = useAuth();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      if (!user?.email) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const res = await axios.get(
          `https://easy-mart-backend-puce.vercel.app/user-role/${user.email}`,
        );

        setRole(res.data.role);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [user?.email]); // ⭐ VERY IMPORTANT

  return { role, loading: authLoading || loading };
};

export default useUserRole;
