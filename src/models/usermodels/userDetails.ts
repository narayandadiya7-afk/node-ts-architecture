import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class UserDetailsDTO extends BaseResponse { }

export class UserDetails extends Model {
    public id!: bigint;
    public userId!: bigint;
    public userName!: string | null;
    public displayName!: string | null;
    public emailId!: string;
    public mobileNo!: string;
    public countryId!: bigint | null;
    public stateId!: bigint | null;
    public districtId!: bigint | null;
    public zipCode!: string | null;
    public currentAddress!: string | null;
    public permanentAddress!: string | null;
    public firmName!: string | null;
    public registrationNo!: string | null;
    public regDate!: Date | null;
    public region!: number | null;
    public createdon!: Date;
    public createdby!: number;
    public updatedon!: Date | null;
    public updatedby!: number | null;
    public isdeleted!: number;
    public deletedon!: Date | null;
    public deletedby!: number | null;
}

UserDetails.init(
    {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.BIGINT,
            allowNull: false,
            field: "user_id",
        },
        userName: {
            type: DataTypes.STRING(255),
            allowNull: true,
            field: "user_name",
        },
        displayName: {
            type: DataTypes.STRING(255),
            allowNull: true,
            field: "display_name",
        },
        emailId: {
            type: DataTypes.STRING(100),
            allowNull: false,
            field: "email_id",
        },
        mobileNo: {
            type: DataTypes.STRING(30),
            allowNull: false,
            field: "mobile_no",
        },
        countryId: {
            type: DataTypes.BIGINT,
            allowNull: true,
            field: "country_id",
        },
        stateId: {
            type: DataTypes.BIGINT,
            allowNull: true,
            field: "state_id",
        },
        districtId: {
            type: DataTypes.BIGINT,
            allowNull: true,
            field: "district_id",
        },
        zipCode: {
            type: DataTypes.STRING(20),
            allowNull: true,
            field: "zip_code",
        },
        currentAddress: {
            type: DataTypes.STRING(500),
            allowNull: true,
            field: "current_address",
        },
        permanentAddress: {
            type: DataTypes.STRING(500),
            allowNull: true,
            field: "permanent_address",
        },
        firmName: {
            type: DataTypes.STRING(255),
            allowNull: true,
            field: "firm_name",
        },
        registrationNo: {
            type: DataTypes.STRING(255),
            allowNull: true,
            field: "registration_no",
        },
        regDate: {
            type: DataTypes.DATE,
            allowNull: true,
            field: "reg_date",
        },
        region: {
            type: DataTypes.SMALLINT,
            allowNull: true,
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
        modelName: "UserDetails",
        tableName: "user_details",
        timestamps: false,
    }
);

export default UserDetails;
