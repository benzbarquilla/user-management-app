import React from "react";
import UserTable from "../../components/UserTable";
import { useUsers } from "../../hooks/useUsers";

const UsersPage = () => {
  const { users, loading, error } = useUsers();
  return (
    <div>
      <UserTable users={users} loading={loading} error={error} />
    </div>
  );
};

export default UsersPage;
