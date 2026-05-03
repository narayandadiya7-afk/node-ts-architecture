import { MenuHierarchy } from "./configModels/menuHierarchy";
import Privileges from "./rolemodels/privilegesMaster";
import { RoleMaster } from "./rolemodels/rolemaster";
import RolePrivileges from "./rolemodels/rolePrivilegesMapping";
import UserDetails from "./usermodels/userDetails";
import { UserMaster } from "./usermodels/userMaster";

import UserRole from "./usermodels/userRoleMapping";

const setupAssociations = () => {

  // UserMaster to UserDetails [ one to one relation ]
  UserMaster.hasOne(UserDetails, { foreignKey: "userId", as: "userdetails" });
  UserDetails.belongsTo(UserMaster, { foreignKey: "userId", as: "user" });

  // UserMaster to RoleMaster [ many to many relation - thorough UserRoleMapping Table ]
  UserMaster.belongsToMany(RoleMaster, { through: "UserRoleMapping", foreignKey: "userId", otherKey: "roleId", as: "roles", });
  RoleMaster.belongsToMany(UserMaster, { through: "UserRoleMapping", foreignKey: "roleId", otherKey: "userId", as: "users", });

  RoleMaster.belongsToMany(Privileges, { through: "RolePrivilegesMapping", foreignKey: "roleId", otherKey: "privilegeId", as: "roleprivileges", });
  Privileges.belongsToMany(RoleMaster, { through: "RolePrivilegesMapping", foreignKey: "privilegeId", otherKey: "roleId", as: "privileges", });


  MenuHierarchy.hasMany(Privileges, {
    foreignKey: "menuid",
    as: "privileges",
  });

  Privileges.belongsTo(MenuHierarchy, {
    foreignKey: "menuid",
    as: "menuprivileges",
  });
};

export default setupAssociations;
