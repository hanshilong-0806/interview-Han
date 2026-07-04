interface People {
    name: string,
    age: any,
    speak: () => string
    eat: () => string
}

var Man: People = {
    name: '死鬼',
    age: 25,
    speak: (): string => {
        return '1';
    },
    eat: (): any => {
        return 'aaaaaaaaaaaaaaaa';
    }
};