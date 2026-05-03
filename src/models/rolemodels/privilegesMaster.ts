import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

class PrivilegesMaster extends Model {
  public id!: bigint;
  public name!: string;
  public privilegeUniqueId!: string;
  public menuId!: number;
  public createdon!: Date;
  public createdby!: number;
  public updatedon!: Date | null;
  public updatedby!: number;
  public isdeleted!: number;
  public deletedon!: Date | null;
  public deletedby!: number;
}

PrivilegesMaster.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    privilegeUniqueId: {
      type: DataTypes.STRING,
      field: "privilege_unique_id"
    },
    menuId: {
      type: DataTypes.INTEGER,
      field: "menu_id"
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
    modelName: "PrivilegesMaster",
    tableName: "privileges_master",
    timestamps: false,
  }
);
export default PrivilegesMaster;
