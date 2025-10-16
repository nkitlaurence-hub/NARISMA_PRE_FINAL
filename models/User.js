module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("User" , {
    Name:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    Email:{
        type:DataTypes.STRING,
        allowNull: false,
    },
    Username:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    Password:{
        type: DataTypes.STRING,
        allowNull: false,
    },


    });

    User.associate = (models) => {
        User.hasMany(models.Bookmark);
    };
    return User
}