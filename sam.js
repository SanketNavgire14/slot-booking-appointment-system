await prisma.bookings.findUnique({
            where: { providerId: data.providerId },
            select: { avalibale: true }
        })

        const convertTo = Number(prisma.bookings.totalslot ?? 0);
        const totaluser = list.length;
        const avalibaleSlot = Math.max(0, convertTo - totaluser)

        if (avalibaleSlot === 0) {
            return {
                slot: 0,
                available: false,
                message: "slot not avalibale"
            }
        }