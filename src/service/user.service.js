import prisma from '../config/database.js';
import { appError } from '../utils/appError.js';
import bcrypt from 'bcryptjs';

const userView = {
    id: true,
    name: true,
    email: true,
    role: true,
};

export const updateUser = async (userId, data) => {
    const updateData = { ...data };

    if (updateData.password) {
        const current = await prisma.user.findUnique({ where: { id: userId } });
        if (!current) {
            throw new appError("User not found", 404);
        }
        if (!(await bcrypt.compare(data.password.oldpassword, current.password))) {
            throw new appError("Old password is incorrect", 401)
        }
        updateData.password = await bcrypt.hash(data.password.newpassword, 12)
    }
    return prisma.user.update({
        where: { id: userId },
        data: updateData,
        select: userView
    });
};

export const getAllUser = () => {
    return prisma.user.findMany({
        select: userView
    });
};

export const getUserById = async (id) => {
    const user = await prisma.user.findUnique({
        where: { id },
        select: userView
    });
    if (!user) {
        throw new appError("User not found", 404);
    }
    return user;
};

export const updateUserRole = async (id, role) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, role: true },
  });

  if (!user) {
    throw new appError('User not found', 404);
  }

  if (user.role === 'ADMIN') {
    throw new appError("Cannot change an admin's role", 403);
  }

  return await prisma.user.update({
    where: { id },
    data: { role },
    select: userView,
  });
};