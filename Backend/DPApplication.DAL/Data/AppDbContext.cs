using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading.Tasks;
using DPApplication.DAL.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace DPApplication.DAL.Data
{
    //public partial class AppDbContext : IdentityDbContext<ApplicationUser>
    public partial class AppDbContext
    : IdentityDbContext<
        ApplicationUser,
        IdentityRole<Guid>,
        Guid>
    {
        public AppDbContext()
        {
        }
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public virtual DbSet<Appointment> Appointments { get; set; }

        //public virtual DbSet<AspNetRole> AspNetRoles { get; set; }

        //public virtual DbSet<AspNetRoleClaim> AspNetRoleClaims { get; set; }

        //public virtual DbSet<AspNetUser> AspNetUsers { get; set; }

        //public virtual DbSet<AspNetUserClaim> AspNetUserClaims { get; set; }

        //public virtual DbSet<AspNetUserLogin> AspNetUserLogins { get; set; }

        //public virtual DbSet<AspNetUserToken> AspNetUserTokens { get; set; }

        public virtual DbSet<Doctor> Doctors { get; set; }

        public virtual DbSet<ErrorLog> ErrorLogs { get; set; }

        public virtual DbSet<MedicalReport> MedicalReports { get; set; }

        public virtual DbSet<Patient> Patients { get; set; }

        public virtual DbSet<RbacModule> RbacModules { get; set; }

        public virtual DbSet<RbacModulePermission> RbacModulePermissions { get; set; }

        public virtual DbSet<RbacRoleAccess> RbacRoleAccesses { get; set; }

        public virtual DbSet<RbacUserAccess> RbacUserAccesses { get; set; }

        public virtual DbSet<RbacUserRole> RbacUserRoles { get; set; }

        //    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        //#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        //        => optionsBuilder.UseSqlServer("Data Source=(localdb)\\MSSQLLocalDB;Initial Catalog=DoctorPatient-Dev;Integrated Security=True;Encrypt=True;TrustServerCertificate=True");

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Appointment>(entity =>
            {
                entity.HasKey(e => e.Id).HasName("PK__Appointm__3214EC070ECB90E3");

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.Notes).HasMaxLength(500);
                entity.Property(e => e.Status)
                    .HasMaxLength(20)
                    .HasDefaultValue("Pending");

                entity.HasOne(d => d.Doctor).WithMany(p => p.Appointments)
                    .HasForeignKey(d => d.DoctorId)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK_Appointments_Doctors");

                entity.HasOne(d => d.Patient).WithMany(p => p.Appointments)
                    .HasForeignKey(d => d.PatientId)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK_Appointments_Patients");
            });

            //modelBuilder.Entity<AspNetRole>(entity =>
            //{
            //    entity.HasIndex(e => e.NormalizedName, "RoleNameIndex")
            //        .IsUnique()
            //        .HasFilter("([NormalizedName] IS NOT NULL)");

            //    entity.Property(e => e.Id).ValueGeneratedNever();
            //    entity.Property(e => e.Name).HasMaxLength(256);
            //    entity.Property(e => e.NormalizedName).HasMaxLength(256);
            //});

            //modelBuilder.Entity<AspNetRoleClaim>(entity =>
            //{
            //    entity.HasIndex(e => e.RoleId, "IX_AspNetRoleClaims_RoleId");

            //    entity.HasOne(d => d.Role).WithMany(p => p.AspNetRoleClaims).HasForeignKey(d => d.RoleId);
            //});

            //modelBuilder.Entity<AspNetUser>(entity =>
            //{
            //    entity.HasIndex(e => e.NormalizedEmail, "EmailIndex");

            //    entity.HasIndex(e => e.NormalizedUserName, "UserNameIndex")
            //        .IsUnique()
            //        .HasFilter("([NormalizedUserName] IS NOT NULL)");

            //    entity.Property(e => e.Id).ValueGeneratedNever();
            //    entity.Property(e => e.ConsentAccepted).HasColumnName("Consent_Accepted");
            //    entity.Property(e => e.ContactVerified).HasColumnName("Contact_Verified");
            //    entity.Property(e => e.CountryCode).HasColumnName("Country_Code");
            //    entity.Property(e => e.Email).HasMaxLength(256);
            //    entity.Property(e => e.EmailVerified).HasColumnName("Email_Verified");
            //    entity.Property(e => e.FirstName).HasColumnName("First_Name");
            //    entity.Property(e => e.LastName).HasColumnName("Last_Name");
            //    entity.Property(e => e.NormalizedEmail).HasMaxLength(256);
            //    entity.Property(e => e.NormalizedUserName).HasMaxLength(256);
            //    entity.Property(e => e.PhotoId).HasColumnName("Photo_Id");
            //    entity.Property(e => e.StatusCode).HasColumnName("Status_Code");
            //    entity.Property(e => e.UserName).HasMaxLength(256);

            //    entity.HasMany(d => d.Roles).WithMany(p => p.Users)
            //        .UsingEntity<Dictionary<string, object>>(
            //            "AspNetUserRole",
            //            r => r.HasOne<AspNetRole>().WithMany().HasForeignKey("RoleId"),
            //            l => l.HasOne<AspNetUser>().WithMany().HasForeignKey("UserId"),
            //            j =>
            //            {
            //                j.HasKey("UserId", "RoleId");
            //                j.ToTable("AspNetUserRoles");
            //                j.HasIndex(new[] { "RoleId" }, "IX_AspNetUserRoles_RoleId");
            //            });
            //});

            //modelBuilder.Entity<AspNetUserClaim>(entity =>
            //{
            //    entity.HasIndex(e => e.UserId, "IX_AspNetUserClaims_UserId");

            //    entity.HasOne(d => d.User).WithMany(p => p.AspNetUserClaims).HasForeignKey(d => d.UserId);
            //});

            //modelBuilder.Entity<AspNetUserLogin>(entity =>
            //{
            //    entity.HasKey(e => new { e.LoginProvider, e.ProviderKey });

            //    entity.HasIndex(e => e.UserId, "IX_AspNetUserLogins_UserId");

            //    entity.HasOne(d => d.User).WithMany(p => p.AspNetUserLogins).HasForeignKey(d => d.UserId);
            //});

            //modelBuilder.Entity<AspNetUserToken>(entity =>
            //{
            //    entity.HasKey(e => new { e.UserId, e.LoginProvider, e.Name });

            //    entity.HasOne(d => d.User).WithMany(p => p.AspNetUserTokens).HasForeignKey(d => d.UserId);
            //});

            modelBuilder.Entity<Doctor>(entity =>
            {
                entity.HasKey(e => e.Id).HasName("PK__Doctors__3214EC07E3333139");

                entity.HasIndex(e => e.LicenseNumber, "UQ__Doctors__E8890166B0FE0486").IsUnique();

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.FirstName).HasColumnName("First_Name");
                entity.Property(e => e.IsActive).HasDefaultValue(true);
                entity.Property(e => e.LastName).HasColumnName("Last_Name");
                entity.Property(e => e.LicenseNumber).HasMaxLength(50);
                entity.Property(e => e.Specialization).HasMaxLength(100);
                entity.Property(e => e.UpdatedAt).HasColumnType("datetime");

                entity.HasOne(d => d.User).WithMany(p => p.Doctors)
                    .HasForeignKey(d => d.UserId)
                    .HasConstraintName("FK_Doctors_AspNetUsers");
            });

            modelBuilder.Entity<ErrorLog>(entity =>
            {
                entity.HasKey(e => e.Id).HasName("PK__ErrorLog__3214EC07B0A91D67");

                entity.Property(e => e.ErrorDate).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.Source).HasMaxLength(255);
            });

            modelBuilder.Entity<MedicalReport>(entity =>
            {
                entity.HasKey(e => e.Id).HasName("PK__MedicalR__3214EC07FEACEE67");

                entity.HasIndex(e => e.AppointmentId, "UQ__MedicalR__8ECDFCC398A222EC").IsUnique();

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.Diagnosis).HasMaxLength(1000);
                entity.Property(e => e.Prescription).HasMaxLength(1000);
                entity.Property(e => e.Remarks).HasMaxLength(1000);

                entity.HasOne(d => d.Appointment).WithOne(p => p.MedicalReport)
                    .HasForeignKey<MedicalReport>(d => d.AppointmentId)
                    .HasConstraintName("FK_MedicalReports_Appointments");
            });

            modelBuilder.Entity<Patient>(entity =>
            {
                entity.HasKey(e => e.Id).HasName("PK__Patients__3214EC07C7BEF765");

                entity.Property(e => e.BloodGroup).HasMaxLength(10);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.FirstName).HasColumnName("First_Name");
                entity.Property(e => e.Gender).HasMaxLength(20);
                entity.Property(e => e.IsActive).HasDefaultValue(true);
                entity.Property(e => e.LastName).HasColumnName("Last_Name");
                entity.Property(e => e.UpdatedAt).HasColumnType("datetime");

                entity.HasOne(d => d.User).WithMany(p => p.Patients)
                    .HasForeignKey(d => d.UserId)
                    .HasConstraintName("FK_Patients_AspNetUsers");
            });

            modelBuilder.Entity<RbacModule>(entity =>
            {
                entity.HasKey(e => e.ModuleId).HasName("PK__rbac_mod__1A2D0653A7FA4C49");

                entity.ToTable("rbac_modules");

                entity.Property(e => e.ModuleId)
                    .HasDefaultValueSql("(newid())")
                    .HasColumnName("module_id");
                entity.Property(e => e.CreatedAt)
                    .HasDefaultValueSql("(sysdatetime())")
                    .HasColumnName("created_at");
                entity.Property(e => e.Name)
                    .HasMaxLength(100)
                    .HasColumnName("name");
                entity.Property(e => e.StatusCode).HasColumnName("status_code");
                entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
            });

            modelBuilder.Entity<RbacModulePermission>(entity =>
            {
                entity.HasKey(e => e.ModulePermissionId).HasName("PK__rbac_mod__B6D1F37A13EF06DF");

                entity.ToTable("rbac_module_permission");

                entity.Property(e => e.ModulePermissionId)
                    .HasDefaultValueSql("(newid())")
                    .HasColumnName("module_permission_id");
                entity.Property(e => e.CreatedAt)
                    .HasDefaultValueSql("(sysdatetime())")
                    .HasColumnName("created_at");
                entity.Property(e => e.ModuleId).HasColumnName("module_id");
                entity.Property(e => e.PermisionCode).HasColumnName("permision_code");
                entity.Property(e => e.PermisionName)
                    .HasMaxLength(150)
                    .HasColumnName("permision_name");
                entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
            });

            modelBuilder.Entity<RbacRoleAccess>(entity =>
            {
                entity.HasKey(e => e.RoleAccessId).HasName("PK__rbac_rol__E8D4CD75613304E1");

                entity.ToTable("rbac_role_access");

                entity.Property(e => e.RoleAccessId)
                    .HasDefaultValueSql("(newid())")
                    .HasColumnName("role_access_id");
                entity.Property(e => e.ModulePermissionId).HasColumnName("module_permission_id");
                entity.Property(e => e.RoleId).HasColumnName("role_id");
            });

            modelBuilder.Entity<RbacUserAccess>(entity =>
            {
                entity.HasKey(e => e.UserAccessId).HasName("PK__rbac_use__549CCA6944EAF164");

                entity.ToTable("rbac_user_access");

                entity.Property(e => e.UserAccessId)
                    .HasDefaultValueSql("(newid())")
                    .HasColumnName("user_access_id");
                entity.Property(e => e.ModulePermissionId).HasColumnName("module_permission_id");
                entity.Property(e => e.UserId).HasColumnName("user_id");
            });

            modelBuilder.Entity<RbacUserRole>(entity =>
            {
                entity.HasKey(e => e.UserRoleId).HasName("PK__rbac_use__B8D9ABA203D6D433");

                entity.ToTable("rbac_user_role");

                entity.Property(e => e.UserRoleId)
                    .HasDefaultValueSql("(newid())")
                    .HasColumnName("user_role_id");
                entity.Property(e => e.RoleId).HasColumnName("role_id");
                entity.Property(e => e.UserId).HasColumnName("user_id");
            });

            OnModelCreatingPartial(modelBuilder);
        }

        partial void OnModelCreatingPartial(ModelBuilder modelBuilder);

    }
}
