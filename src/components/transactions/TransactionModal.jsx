import { Modal } from '../modal/Modal'
import { TransactionForm } from '../forms/TransactionForm'

export function TransactionModal({ open, mode, initial, editingId, onClose, onCreate, onUpdate }) {
  return (
    <Modal open={open} title={mode === 'add' ? 'Add Transaction' : 'Edit Transaction'} onClose={onClose}>
      <TransactionForm
        key={mode === 'edit' && initial?.id ? initial.id : 'new-transaction'}
        initial={initial}
        onCancel={onClose}
        onSubmit={(payload) => {
          if (mode === 'add') {
            onCreate(payload)
          } else if (mode === 'edit' && editingId) {
            onUpdate(editingId, payload)
          }
          onClose()
        }}
      />
    </Modal>
  )
}
