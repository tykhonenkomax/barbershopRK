import { fireEvent, render, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../reducers';
import Header from './Header';
import Hero from '../Hero/Hero';

jest.mock('axios', () => ({
    __esModule: true,
    default: {}
}));

test('shows the booking call to action in the hero for the burger layout and in the open menu', () => {
    const { container } = render(
        <Provider store={store}>
            <Header />
            <Hero />
        </Provider>
    );
    const header = container.querySelector('.header');
    const hero = container.querySelector('.hero');

    expect(header).not.toBeNull();
    expect(hero).not.toBeNull();
    const menuButton = within(header).getByRole('button', { name: 'Відкрити меню' });
    const menu = header.querySelector('#main-navigation-menu');

    const heroBooking = within(hero).getByRole('link', { name: 'Записатися' });
    expect(heroBooking.className).toBe('hero__btn');
    expect(heroBooking.getAttribute('href')).toBe(
        'https://w.wlaunch.net/c/rock_n_roll_hair/b/4926a617-9693-11ea-8c6f-75bfbdeb2ab4/s'
    );
    expect(within(header).queryByRole('link', { name: 'Записатися' })).toBeNull();
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(menuButton.getAttribute('aria-controls')).toBe('main-navigation-menu');
    expect(menu.getAttribute('aria-hidden')).toBe('true');

    fireEvent.click(menuButton);
    const bookingLink = within(header).getByRole('link', { name: 'Записатися' });

    expect(bookingLink.getAttribute('href')).toBe(
        'https://w.wlaunch.net/c/rock_n_roll_hair/b/4926a617-9693-11ea-8c6f-75bfbdeb2ab4/s'
    );
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(menu.getAttribute('aria-hidden')).toBe('false');

    fireEvent.click(within(header).getByRole('button', { name: 'Закрити меню' }));
    expect(within(header).queryByRole('link', { name: 'Записатися' })).toBeNull();
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(menu.getAttribute('aria-hidden')).toBe('true');
});
