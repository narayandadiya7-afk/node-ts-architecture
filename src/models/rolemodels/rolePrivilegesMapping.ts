import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

class RolePrivilegesMapping extends Model {
  public id!: number;
  public roleId!: number;
  public privilegeId!: number;
  public createdon!: Date;
  public createdby!: number;
  public updatedon!: Date | null;
  public updatedby!: number;
  public isdeleted!: number;
  public deletedon!: Date | null;
  public deletedby!: number;
}

RolePrivilegesMapping.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    roleId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "role_id"
    },
    privilegeId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "privilege_id"
    },
    createdon: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    createdby: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    updatedon: {
      type: DataTypes.DATE,
      allowNull: true
    },
    updatedby: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    isdeleted: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
    deletedon: {
      type: DataTypes.DATE,
      allowNull: true
    },
    deletedby: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
  },
  {
    sequelize,
    modelName: "RolePrivilegesMapping",
    tableName: "role_privileges_mapping",
    timestamps: false,
  }
);
export default RolePrivilegesMapping;
