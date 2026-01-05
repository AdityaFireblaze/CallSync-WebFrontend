import React, { useState, useEffect } from 'react';
import UsersTable from '../../../components/Manage/Users/UsersTable';
import UsersHeader from '../../../components/Manage/Users/UsersHeader';
import CreateUserModal from '../../../components/Manage/Users/CreateUserModal';
import { listUsers, createUser, updateUser, deleteUser } from '../../../api/users';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [showTrashed, setShowTrashed] = useState(false);
  const [showCount, setShowCount] = useState(25);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const load = () => {
    listUsers().then(setUsers).catch((err) => console.error('Load users error', err));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (payload) => {
    try {
      await createUser(payload);
      setIsCreateOpen(false);
      load();
    } catch (err) { console.error(err); alert('Create failed'); }
  };

  const handleUpdate = async (payload) => {
    try {
      await updateUser(editingUser._id || editingUser.id, payload);
      setEditingUser(null);
      load();
    } catch (err) { console.error(err); alert('Update failed'); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      load();
    } catch (err) { console.error(err); alert('Delete failed'); }
  };

  return (
    <div className="w-full space-y-6">
      <UsersHeader onAddUser={() => setIsCreateOpen(true)} />

      <UsersTable
        users={users}
        showTrashed={showTrashed}
        setShowTrashed={setShowTrashed}
        showCount={showCount}
        setShowCount={setShowCount}
        onDelete={(id) => handleDelete(id)}
        onEdit={(user) => setEditingUser(user)}
        onRestoreUser={() => {}}
        onPermanentDelete={(id) => handleDelete(id)}
      />

      <CreateUserModal
        isOpen={isCreateOpen || !!editingUser}
        onClose={() => { setIsCreateOpen(false); setEditingUser(null); }}
        onUserCreated={handleCreate}
        onUserUpdated={handleUpdate}
        editingUser={editingUser}
      />
    </div>
  );
};

export default UsersPage;
