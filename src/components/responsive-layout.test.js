import fs from 'fs';
import path from 'path';

const responsiveStyles = [
    'Header/header.scss',
    'Navbar/navbar.scss',
    'About/about.scss'
];

test.each(responsiveStyles)('%s uses the 1280px responsive breakpoint', (relativePath) => {
    const source = fs.readFileSync(path.join(__dirname, relativePath), 'utf8');

    expect(source).toMatch(/@media screen and \(max-width:\s*1280px\)/);
    expect(source).not.toMatch(/@media screen and \(max-width:\s*1024px\)/);
});

test('the closed responsive menu is fully hidden and non-interactive', () => {
    const source = fs.readFileSync(path.join(__dirname, 'Navbar/navbar.scss'), 'utf8');

    expect(source).not.toContain('translateX(1000px)');
    expect(source).toContain('transform: translateX(100%);');
    expect(source).toContain('visibility: hidden;');
    expect(source).toContain('pointer-events: none;');
});

test('the responsive About image fills the expanded section', () => {
    const source = fs.readFileSync(path.join(__dirname, 'About/about.scss'), 'utf8');

    expect(source).toMatch(
        /@media screen and \(max-width:\s*1280px\)[\s\S]*&__img\s*\{[\s\S]*height:\s*100%;/
    );
});
