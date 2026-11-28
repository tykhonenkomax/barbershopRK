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
        { title: 'Батько та два сини', price: '1450' },
        { title: 'Дитяча стрижка (до 12 років)', price: '700' },
        { title: 'Стрижка наголо + моделювання бороди', price: '800' },
        { title: 'Стрижка кучерявого волосся', price: '800' }
    ]);
});

test('keeps the senior-barber prices at their published values', () => {
    const { container } = render(<Tabs />);
    fireEvent.click(screen.getByText('Старший'));

    expect(getActiveRows(container)).toEqual([
        { title: 'Стрижка', price: '700' },
        { title: 'Стрижка машинкою', price: '600' },
        { title: 'Подовжена стрижка', price: '700' },
        { title: 'Стрижка+моделювання бороди', price: '850' },
        { title: 'Моделювання бороди', price: '400' },
        { title: 'Батько та син', price: '950' },
        { title: 'Батько та два сини', price: '1150' },
        { title: 'Дитяча стрижка (до 12 років)', price: '650' },
        { title: 'Стрижка наголо + моделювання бороди', price: '750' }
    ]);
});
