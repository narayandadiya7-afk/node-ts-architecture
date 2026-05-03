import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

class UserRoleMapping extends Model {
  public id!: number;
  public userId!: number;
  public roleId!: number;
  public createdby!: number;
  public updatedon!: Date | null;
  public updatedby!: number;
  public isdeleted!: number;
  public deletedon!: Date | null;
  public deletedby!: number;

}

UserRoleMapping.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "user_id"
    },
    roleId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "role_id"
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
    modelName: "UserRoleMapping",
    tableName: "user_role_mapping",
    timestamps: false,
  }
);

export default UserRoleMapping;
