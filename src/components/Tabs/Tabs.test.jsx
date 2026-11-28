import { fireEvent, render, screen, within } from '@testing-library/react';
import Tabs from './Tabs';

const getActiveRows = (container) => {
    const activeTab = container.querySelector('.tabs__content-item.tab-active');
    expect(activeTab).not.toBeNull();

    return within(activeTab).getAllByRole('listitem').map((row) => ({
        title: row.querySelector('.tabs__info-title').textContent,
        price: row.querySelector('.tabs__info-price').textContent
    }));
};

test('shows the increased Max prices in the top-barber tab', () => {
    const { container } = render(<Tabs />);
    fireEvent.click(screen.getByText('Топ'));

    expect(getActiveRows(container)).toEqual([
        { title: 'Стрижка', price: '800' },
        { title: 'Стрижка машинкою', price: '700' },
        { title: 'Подовжена стрижка', price: '800' },
        { title: 'Стрижка+моделювання бороди', price: '1000' },
        { title: 'Моделювання бороди', price: '450' },
        { title: 'Батько та син', price: '1050' },
        { title: 'Батько та два сини', price: '1550' },
        { title: 'Дитяча стрижка (до 12 років)', price: '700' },
        { title: 'Стрижка наголо + моделювання бороди', price: '800' },
        { title: 'Стрижка кучерявого волосся', price: '800' }
    ]);
});

test('shows the supplied senior-barber prices', () => {
    const { container } = render(<Tabs />);
    fireEvent.click(screen.getByText('Старший'));

    expect(getActiveRows(container)).toEqual([
        { title: 'Стрижка', price: '750' },
        { title: 'Стрижка машинкою', price: '650' },
        { title: 'Подовжена стрижка', price: '750' },
        { title: 'Стрижка+моделювання бороди', price: '900' },
        { title: 'Моделювання бороди', price: '400' },
        { title: 'Батько та син', price: '1050' },
        { title: 'Батько та два сини', price: '1500' },
        { title: 'Дитяча стрижка (до 12 років)', price: '650' },
        { title: 'Стрижка наголо + моделювання бороди', price: '750' }
    ]);
});

test('shows the supplied barber prices', () => {
    const { container } = render(<Tabs />);
    fireEvent.click(screen.getByText('Барбер'));

    expect(getActiveRows(container)).toEqual([
        { title: 'Стрижка', price: '450' },
        { title: 'Стрижка машинкою', price: '400' },
        { title: 'Подовжена стрижка', price: '-\\-' },
        { title: 'Стрижка+моделювання бороди', price: '550' },
        { title: 'Моделювання бороди', price: '250' },
        { title: 'Батько та син', price: '-\\-' },
        { title: 'Батько та два сини', price: '-\\-' },
        { title: 'Дитяча стрижка (до 12 років)', price: '400' },
        { title: 'Стрижка наголо + моделювання бороди', price: '500' }
    ]);
});
