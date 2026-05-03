import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";
import CommonRequestModel from "../common/commonRequestModel";


export class UserMasterModelDTO extends BaseResponse {
  public filterModel: CommonRequestModel | undefined;
}

export class UserMaster extends Model {
  public id!: number;
  public userType!: number;
  public userName!: string;
  public displayName!: string;
  public emailId!: string;
  public mobileNumber!: string;
  public password!: string;
  public previousPassword?: string;
  public isMaster!: number;
  public orgId?: number;
  public createdon?: Date;
  public createdby?: number;
  public updatedon?: Date;
  public updatedby?: number;
  public isdeleted!: number;
  public deletedon?: Date;
  public deletedby?: number;
}

UserMaster.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    userType: {
      type: DataTypes.SMALLINT,
      defaultValue: 0,
      field: "user_type"
    },
    userName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: "user_name"
    },
    displayName: {
      type: DataTypes.STRING(255),
      field: "display_name"
    },
    emailId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: "email_id"
    },
    mobileNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: "mobile_number"
    },
    password: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    previousPassword: {
      type: DataTypes.STRING(500),
      field: "previous_password"
    },
    isMaster: {
      type: DataTypes.SMALLINT,
      allowNull: true,
      defaultValue: 0,
    },
    orgId: {
      type: DataTypes.INTEGER,
      field: "org_id"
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
    modelName: "UserMaster",
    tableName: "user_master",
    timestamps: false,
  }
);
