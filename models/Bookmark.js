module.exports = (sequelize, DataTypes) => {
    const Bookmark = sequelize.define("Bookmark", {
        Title:{
            type:DataTypes.STRING,
            allowNull: false,
        },
        URL: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        
        DateAdded:{
            type: DataTypes.DATE,
            allowNull: false,
        },
        
    });

    Bookmark.associate = (models) => {
        Bookmark.belongsTo(models.User);
        Bookmark.belongsTo(models.Category);
    };

    return Bookmark
}