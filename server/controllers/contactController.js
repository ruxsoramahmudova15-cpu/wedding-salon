// Contact controller
const Contact = require('../models/Contact');

/**
 * Aloqa formasi yuborish
 * @route POST /api/contact
 * @access Public
 */
const submitContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Xabaringiz qabul qilindi',
      data: contact
    });
  } catch (error) {
    console.error('SubmitContact xatosi:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Barcha aloqa xabarlarini olish
 * @route GET /api/contact
 * @access Private
 */
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    console.error('GetContacts xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Aloqa xabarini o'chirish
 * @route DELETE /api/contact/:id
 * @access Private
 */
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Xabar topilmadi'
      });
    }

    res.json({
      success: true,
      message: 'Xabar o\'chirildi'
    });
  } catch (error) {
    console.error('DeleteContact xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

module.exports = {
  submitContact,
  getContacts,
  deleteContact
};
