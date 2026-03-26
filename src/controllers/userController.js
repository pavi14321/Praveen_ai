const getUsers = (req, res) => {
    res.json({
        message: "User list fetched successfully 🚀"
    });
};

module.exports = { getUsers };