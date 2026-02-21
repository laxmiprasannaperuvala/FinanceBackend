import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
	try {
		const authHeader = req.header('Authorization');

		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			return res
				.status(401)
				.json({ message: 'Authorization header missing or invalid format' });
		}

		const accessToken = authHeader.replace('Bearer ', '');

		if (!accessToken) {
			return res.status(401).json({ message: 'Access token missing' });
		}

		const user = await jwt.verify(accessToken, process.env.SECRET_KEY);
		if (!user) {
			return res.status(401).json({ message: 'Invalid token' });
		}

		req.user = user;
		next();
	} catch (error) {
		if (error.name === 'TokenExpiredError') {
			return res.status(401).json({ message: 'Token expired' });
		} else if (error.name === 'JsonWebTokenError') {
			return res.status(401).json({ message: 'Invalid token' });
		}

		console.log('Auth error:', error.message);
		return res.status(500).json({ message: 'Some Error Occurred During Auth' });
	}
};

export { authUser };
