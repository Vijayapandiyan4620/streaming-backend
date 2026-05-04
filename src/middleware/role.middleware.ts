
export const allowRole = (...roles: string[]) => {
  return (req: any, res: any, next: any) => {

    
    if (!req.user) {
        console.log("USER:", req.user);
      return res.status(401).json({ message: "Unauthorized" });
    }

    
    if (!roles.includes(req.user.role)) {
      console.log("User role:", req.user.role);
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};
