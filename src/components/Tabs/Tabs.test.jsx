import { fireEvent, render, screen, within } from '@testing-library/react';
import Tabs from './Tabs';

test('shows the increased senior-barber prices', () => {
    const { container } = render(<Tabs />);

    fireEvent.click(screen.getByText('Старший'));

    const activeTab = container.querySelector('.tabs__content-item.tab-active');
    expect(activeTab).not.toBeNull();

    const rows = within(activeTab).getAllByRole('listitem').map((row) => ({
        title: row.querySelector('.tabs__info-title').textContent,
        price: row.querySelector('.tabs__info-price').textContent
    }));

    expect(rows).toEqual([
        { title: 'Стрижка', price: '750' },
        { title: 'Стрижка машинкою', price: '650' },
        { title: 'Подовжена стрижка', price: '750' },
        { title: 'Стрижка+моделювання бороди', price: '900' },
        { title: 'Моделювання бороди', price: '450' },
        { title: 'Батько та син', price: '1000' },
        { title: 'Батько та два сини', price: '1200' },
        { title: 'Дитяча стрижка (до 12 років)', price: '700' },
        { title: 'Стрижка наголо + моделювання бороди', price: '800' }
    ]);
});
