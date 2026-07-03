export const adminAuth = (req, res, next) => {
    const provided = req.headers['authkey'];
    const expected = process.env.AUTH_SECRET_ADMIN;
    if (!provided || provided !== expected) {
        return res.status(401).json({ success: false, message: 'Unauthorized: invalid admin auth key' });
    }
    next();
};
