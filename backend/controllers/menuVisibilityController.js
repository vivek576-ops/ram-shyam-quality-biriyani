const MenuVisibility = require('../models/MenuVisibility');

const DEFAULT_VISIBILITY = {
  sambar: true,
  dal: true,
  defaultBrinjal: true
};

// Get current visibility settings
const getMenuVisibility = async (req, res, next) => {
  try {
    let settings = await MenuVisibility.findOne().lean();

    if (!settings) {
      settings = await MenuVisibility.create(DEFAULT_VISIBILITY);
    }

    return res.status(200).json({
      success: true,
      data: {
        sambar: settings.sambar,
        dal: settings.dal,
        defaultBrinjal: settings.defaultBrinjal
      }
    });
  } catch (error) {
    next(error);
  }
};

// Update one fixed curry visibility
const updateMenuVisibility = async (req, res, next) => {
  try {
    const { item, visible } = req.body;

    const allowedItems = [
      'sambar',
      'dal',
      'defaultBrinjal'
    ];

    if (!allowedItems.includes(item)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid menu item.'
      });
    }

    if (typeof visible !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'Visibility must be true or false.'
      });
    }

    const update = {
      [item]: visible
    };

    const settings = await MenuVisibility.findOneAndUpdate(
      {},
      { $set: update },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(200).json({
      success: true,
      message: `${item} visibility updated successfully.`,
      data: {
        sambar: settings.sambar,
        dal: settings.dal,
        defaultBrinjal: settings.defaultBrinjal
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMenuVisibility,
  updateMenuVisibility
};