interface AdminHeaderProps {
  title: string;
  description: string;
  adminEmail?: string;
}

function AdminHeader({
  title,
  description,
  adminEmail,
}: AdminHeaderProps) {
  return (
    <header className="admin-header">
      <div className="admin-header-content">
        <div>
          <div className="admin-breadcrumb">
            <span>WORKSPACE</span>
            <span>/</span>
            <span>ADMIN</span>
          </div>

          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <div className="admin-header-profile">
          <div className="admin-profile-avatar">E</div>

          <div className="admin-profile-info">
            <strong>Administrator</strong>
            <span>{adminEmail || "Admin account"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;