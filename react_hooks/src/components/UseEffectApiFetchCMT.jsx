import React, { useEffect, useState } from "react";

const UseEffectApiFetchCMT = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments").then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch Users");
        }
        return response.json();
    }).then((data) => {
        setUsers(data);
        setLoading(false);
    })
        .catch((error) => {
            console.log(error);
            setLoading(false);
      })
  },[]);
    return
    (

        <></>
    );
};

export default UseEffectApiFetchCMT;
