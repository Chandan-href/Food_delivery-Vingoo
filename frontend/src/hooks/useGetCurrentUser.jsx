import React from "react";
import { useEffect } from "react";
import axios from "axios";
import { backenUrl } from "../App";

const useGetCurrentUser = () => {
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(backenUrl + "/api/user/current", {
          withCredentials: true,
        });

        console.log(response);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []);
};

export default useGetCurrentUser;
