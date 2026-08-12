const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    const result = await prisma.chapter.updateMany({
        where: {
            youtubeVidLink: 'https://www.youtube.com/watch?v=KfVpPpXwXqY'
        },
        data: {
            youtubeVidLink: 'https://www.youtube.com/watch?v=jfKfPfyJRdk'
        }
    });
    console.log(`Updated ${result.count} chapters`);
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
