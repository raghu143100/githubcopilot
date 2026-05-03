import { render, screen, fireEvent } from '@testing-library/react';
import ImageUpload from './ImageUpload';

describe('ImageUpload component', () => {
  it('disables submit button before a file is selected', () => {
    render(<ImageUpload onSubmit={vi.fn()} isSubmitting={false} />);

    const button = screen.getByRole('button', { name: /generate epics/i });
    expect(button).toBeDisabled();
  });

  it('calls onSubmit when a valid file is selected and the form is submitted', async () => {
    const onSubmit = vi.fn();
    render(<ImageUpload onSubmit={onSubmit} isSubmitting={false} />);

    const file = new File(['dummy content'], 'diagram.png', { type: 'image/png' });
    const input = screen.getByLabelText(/drag and drop an image here/i) as HTMLInputElement;
    fireEvent.change(input, { target: { files: [file] } });

    const button = screen.getByRole('button', { name: /generate epics/i });
    expect(button).toBeEnabled();

    fireEvent.click(button);
    expect(onSubmit).toHaveBeenCalledWith(file);
  });
});
